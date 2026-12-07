---
name: Vue Code Style
description: This file describes the Vue 3 code style for the project.
---

# Use the following Vue 3 code style guidelines for the project:

- Use Composition API with `ref` and `reactive` for local state management. But prefer `ref` for primitive values and `reactive` for objects and arrays.
- Use `script setup` for all components and prefer typed `defineProps` and `defineEmits`. Alwasy type props and emitted events using interfaces or types.
- Use `v-model` with typed props and events, and prefer using `modelValue` as the prop name for v-model.
- Use `defineExpose` to expose component methods and properties to the parent component.
- Use `watch` for reactive state changes.
- Use `computed` for derived state and prefer using `readonly` for computed properties that should not be modified.
- Use `provide` and `inject` for dependency injection and prefer using symbols for keys.

# Component strucutre

- Component should be as small as possible and follow Signel Responsibility Principle. If a component is too big, split it into smaller components.
- Use PascalCase for component names and file names. The file name should match the component name.
- Use kebab-case for component folder names.
- Use `index.vue` as the main component file name in a folder, and use other files for sub-components or composables.
