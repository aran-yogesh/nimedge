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
 * Declares that `agent` must run **after** every agent in `dependencies`
 * within the NIMEdge governance pipeline.
 *
 * Returns an `{ agent, dependencies }` object that records which
 * {@link Agent} instances must finish processing a given
 * {@link LLMInteraction} before `agent` is allowed to start. Collect
 * these objects into an array and pass them to {@link resolvePipeline}
 * to compute a topologically-sorted execution order, then run the
 * result with {@link executePipeline}.
 *
 * Declarations are purely structural — an agent's `enabled` flag is
 * **not** evaluated here. Disabled agents still participate in the
 * dependency graph so that ordering remains deterministic; they are
 * skipped at execution time by {@link executePipeline}.
 *
 * The built-in NIMEdge pipeline declares the following dependency
 * graph (`ResponseAgent` has two parents, which a flat tree cannot
 * fully represent):
 *
 * ```
 * PolicyEnforcerAgent   (root — no dependencies)
 *   ├──► VerifierAgent
 *   ├──► AuditLoggerAgent
 *   │
 *   └──► ResponseAgent   (also depends on VerifierAgent)
 *           └──► FeedbackAgent
 * ```
 *
 * @typeParam T - Concrete type extending {@link Agent}. Inferred from
 *   `agent`, which constrains `dependencies` to the same type so the
 *   compiler rejects mismatched agent types.
 *
 * @param agent - The agent being registered. Must implement the
 *   {@link Agent} interface (`name`, `type`, `enabled`, `process`).
 *   Cannot be `null` or `undefined`.
 * @param dependencies - Agents that must execute **before** `agent`.
 *   Pass `[]` or omit to mark `agent` as a pipeline root with no
 *   prerequisites. Duplicates are allowed but have no extra effect.
 *
 * @returns An `{ agent, dependencies }` object. Pass an array of
 *   these to {@link resolvePipeline} to compute execution order.
 *
 * @throws {Error} If `agent` is `null` or `undefined`.
 * @throws {Error} If `dependencies` contains an agent whose `name`
 *   matches `agent.name` (self-dependency). The check compares the
 *   `name` string, not object identity.
 *
 * @see {@link resolvePipeline} to topologically sort declarations and
 *   detect circular dependencies.
 * @see {@link executePipeline} to run the sorted agents against an
 *   {@link LLMInteraction}.
 *
 * @example
 * ```ts
 * import { Depends, resolvePipeline, executePipeline } from '../utils/depends';
 *
 * const declarations = [
 *   Depends(agents.policyEnforcer, []),
 *   Depends(agents.verifier, [agents.policyEnforcer]),
 *   Depends(agents.auditLogger, [agents.policyEnforcer]),
 *   Depends(agents.responseAgent, [agents.policyEnforcer, agents.verifier]),
 *   Depends(agents.feedbackAgent, [agents.responseAgent]),
 * ];
 *
 * const pipeline = resolvePipeline(declarations);
 * const actions = await executePipeline(pipeline, interaction);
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
 * Topologically sorts agent dependency declarations into a safe
 * sequential execution order using Kahn's algorithm.
 *
 * @param declarations - Array of objects produced by {@link Depends}.
 * @returns A resolved pipeline with `order` (agents sorted
 *   dependencies-first) and `graph` (a map from each agent name to
 *   its dependency names, useful for debugging).
 * @throws {Error} If the dependency graph contains a cycle.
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
 * Executes every enabled agent in pipeline order against a shared
 * {@link LLMInteraction}, collecting all resulting actions.
 *
 * Agents whose `enabled` flag is `false` are silently skipped.
 * Each agent receives the **same** interaction reference, so
 * mutations by earlier agents (e.g. pushing violations) are visible
 * to later ones.
 *
 * @param pipeline - A resolved pipeline from {@link resolvePipeline}.
 * @param interaction - The interaction to process.
 * @returns All {@link AgentAction} objects produced, in pipeline order.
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
