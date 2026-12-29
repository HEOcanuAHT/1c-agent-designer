## Architectural Anti-Patterns

### Big Ball of Mud
- No clear structure
- Everything depends on everything
- **Impact**: Unmaintainable, high change risk

### God Module
- One module does everything
- Hundreds of procedures in single module
- **Impact**: Hard to understand, test, modify

### Tight Coupling
- Modules directly dependent on implementation details
- Changes cascade across modules
- **Impact**: High modification cost

### Copy-Paste Architecture
- Same code in multiple places
- No shared modules
- **Impact**: Inconsistency, maintenance burden

### Premature Optimization
- Complex caching before proving need
- Over-engineered for current scale
- **Impact**: Unnecessary complexity
