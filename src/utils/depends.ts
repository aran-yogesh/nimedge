import { Agent, LLMInteraction, AgentAction } from '../types';

interface DependencyDeclaration<T extends Agent = Agent> {
  agent: T;
  dependencies: T[];
}

interface ResolvedPipeline {
  order: Agent[];
  graph: Map<string, string[]>;
}

/**
 * Declares a dependency relationship between agents in the NIMEdge governance pipeline.
 *
 * Use `Depends` to specify that a given agent requires one or more other agents to
 * have already processed the current `LLMInteraction` before it runs. This enables
 * deterministic, topologically-sorted execution of the multi-agent pipeline while
 * keeping each agent's own code free of ordering logic.
 *
 * The function returns a {@link DependencyDeclaration} object that can be passed to
 * {@link resolvePipeline} to compute a safe execution order for the full set of
 * agents. If the resulting dependency graph contains a cycle,
 * `resolvePipeline` will throw at startup rather than silently producing
 * incorrect results at runtime.
 *
 * @typeParam T - The concrete agent type, inferred from the first argument.
 *
 * @param agent - The agent that has dependencies. Must satisfy the {@link Agent}
 *   interface (i.e. expose `name`, `type`, `enabled`, and `process`).
 * @param dependencies - Zero or more agents that must execute **before** `agent`.
 *   Passing an empty array is valid and means the agent has no prerequisites.
 *
 * @returns A {@link DependencyDeclaration} that pairs the agent with its
 *   prerequisite list. Feed these declarations into {@link resolvePipeline} to
 *   obtain the final execution order.
 *
 * @throws {Error} If `agent` is null/undefined or if `agent` appears in its own
 *   `dependencies` list (direct self-dependency).
 *
 * @example
 * ```ts
 * import { Depends, resolvePipeline, executePipeline } from '../utils/depends';
 *
 * const declarations = [
 *   Depends(policyEnforcer, []),
 *   Depends(verifier,       [policyEnforcer]),
 *   Depends(auditLogger,    [policyEnforcer]),
 *   Depends(responseAgent,  [policyEnforcer, verifier]),
 *   Depends(feedbackAgent,  [responseAgent]),
 * ];
 *
 * const pipeline = resolvePipeline(declarations);
 * const actions  = await executePipeline(pipeline, interaction);
 * ```
 */
export function Depends<T extends Agent>(
  agent: T,
  dependencies: T[] = [],
): DependencyDeclaration<T> {
  if (!agent) {
    throw new Error('Depends: agent must not be null or undefined');
  }

  const selfDep = dependencies.find((dep) => dep.name === agent.name);
  if (selfDep) {
    throw new Error(
      `Depends: agent "${agent.name}" cannot depend on itself`,
    );
  }

  return { agent, dependencies };
}

/**
 * Performs a topological sort on the declared agent dependencies and returns
 * a pipeline whose `order` array is safe to execute sequentially.
 *
 * The algorithm is Kahn's algorithm (BFS-based topological sort). It detects
 * cycles and throws immediately if one is found, preventing silent infinite
 * loops or non-deterministic agent ordering.
 *
 * @param declarations - The list of {@link DependencyDeclaration} objects
 *   produced by {@link Depends}.
 *
 * @returns A {@link ResolvedPipeline} containing:
 *   - `order`  – agents in safe execution order (dependencies first).
 *   - `graph`  – a `Map` from each agent name to the names it depends on,
 *     useful for debugging or visualisation.
 *
 * @throws {Error} If a cycle is detected among the declared dependencies.
 *
 * @example
 * ```ts
 * const pipeline = resolvePipeline(declarations);
 * console.log(pipeline.order.map(a => a.name));
 * // => ['PolicyEnforcerAgent', 'VerifierAgent', 'AuditLoggerAgent', ...]
 * ```
 */
export function resolvePipeline(
  declarations: DependencyDeclaration[],
): ResolvedPipeline {
  const agentMap = new Map<string, Agent>();
  const graph = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  for (const decl of declarations) {
    agentMap.set(decl.agent.name, decl.agent);
    graph.set(
      decl.agent.name,
      decl.dependencies.map((d) => d.name),
    );
    inDegree.set(decl.agent.name, decl.dependencies.length);
  }

  const queue: string[] = [];
  for (const [name, degree] of inDegree) {
    if (degree === 0) {
      queue.push(name);
    }
  }

  const sorted: Agent[] = [];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (visited.has(current)) continue;
    visited.add(current);

    const agent = agentMap.get(current);
    if (agent) sorted.push(agent);

    for (const [name, deps] of graph) {
      if (visited.has(name)) continue;
      const unmetCount = deps.filter((d) => !visited.has(d)).length;
      if (unmetCount === 0) {
        queue.push(name);
      }
    }
  }

  if (sorted.length !== declarations.length) {
    const missing = declarations
      .map((d) => d.agent.name)
      .filter((n) => !visited.has(n));
    throw new Error(
      `Depends: circular dependency detected involving: ${missing.join(', ')}`,
    );
  }

  return { order: sorted, graph };
}

/**
 * Runs every enabled agent in the resolved pipeline order against the given
 * interaction and collects all resulting actions.
 *
 * Agents whose `enabled` flag is `false` are silently skipped. Each agent
 * receives the **same** `LLMInteraction` reference, so mutations made by
 * earlier agents (e.g. pushing violations) are visible to later ones — this
 * is the intended data-flow mechanism of the NIMEdge pipeline.
 *
 * @param pipeline - A {@link ResolvedPipeline} obtained from
 *   {@link resolvePipeline}.
 * @param interaction - The interaction to process through the pipeline.
 *
 * @returns A flat array of {@link AgentAction} objects produced by all agents
 *   that ran, in pipeline order.
 *
 * @example
 * ```ts
 * const pipeline = resolvePipeline(declarations);
 * const actions  = await executePipeline(pipeline, interaction);
 * interaction.agentActions.push(...actions);
 * ```
 */
export async function executePipeline(
  pipeline: ResolvedPipeline,
  interaction: LLMInteraction,
): Promise<AgentAction[]> {
  const allActions: AgentAction[] = [];

  for (const agent of pipeline.order) {
    if (!agent.enabled) continue;
    const actions = await agent.process(interaction);
    allActions.push(...actions);
  }

  return allActions;
}
