import { PolicyEnforcerAgent } from './PolicyEnforcerAgent';
import { AuditLoggerAgent } from './AuditLoggerAgent';
import { ResponseAgent } from './ResponseAgent';
import { FeedbackAgent } from './FeedbackAgent';
import { VerifierAgent } from './VerifierAgent';
import { Depends, resolvePipeline } from '../utils/depends';

export const agents = {
  policyEnforcer: new PolicyEnforcerAgent(),
  auditLogger: new AuditLoggerAgent(),
  responseAgent: new ResponseAgent(),
  feedbackAgent: new FeedbackAgent(),
  verifier: new VerifierAgent()
};

export const agentDependencies = [
  Depends(agents.policyEnforcer, []),
  Depends(agents.verifier, [agents.policyEnforcer]),
  Depends(agents.auditLogger, [agents.policyEnforcer]),
  Depends(agents.responseAgent, [agents.policyEnforcer, agents.verifier]),
  Depends(agents.feedbackAgent, [agents.responseAgent]),
];

export const agentPipeline = resolvePipeline(agentDependencies);

export * from './PolicyEnforcerAgent';
export * from './AuditLoggerAgent';
export * from './ResponseAgent';
export * from './FeedbackAgent';
export * from './VerifierAgent';