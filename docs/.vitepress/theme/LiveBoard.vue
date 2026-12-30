<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import type { ComponentType } from 'react';
import type { Root } from 'react-dom/client';
import type { BoardData } from '../../../src/index';

/**
 * Runs `docs/demos/<demo>.tsx`. The slot holds the same file as a code block
 * (`<<< @/demos/<demo>.tsx`), so the code on the page is the code that runs.
 */
const props = withDefaults(defineProps<{ demo: string; data?: boolean }>(), { data: true });

const demos = import.meta.glob<{ default: ComponentType }>('../../demos/*.tsx');

const host = ref<HTMLElement>();
const board = ref('');
const error = ref('');

let root: Root | null = null;
let unmounted = false;

/** JSON with one line per column. */
function show({ columns }: BoardData): string {
  const lines = columns.map((column) => `    ${JSON.stringify(column)}`);
  return `{\n  "columns": [\n${lines.join(',\n')}\n  ]\n}`;
}

onMounted(async () => {
  try {
    const load = demos[`../../demos/${props.demo}.tsx`];
    if (!load) throw new Error(`There is no demo called "${props.demo}".`);

    const [{ createElement }, { createRoot }, { ReportContext }, { default: Demo }] = await Promise.all([
      import('react'),
      import('react-dom/client'),
      import('./instrumented'),
      load(),
    ]);
    if (unmounted) return;

    const report = (value: BoardData) => {
      board.value = show(value);
    };

    root = createRoot(host.value!);
    root.render(createElement(ReportContext.Provider, { value: report }, createElement(Demo)));
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : String(cause);
  }
});

onBeforeUnmount(() => {
  unmounted = true;
  root?.unmount();
});
</script>

<template>
  <div class="live-board">
    <div class="live-board__stage">
      <p v-if="error" class="live-board__error">{{ error }}</p>

      <div class="live-board__canvas">
        <span class="live-board__canvas-label">Live demo</span>
        <div ref="host" class="live-board__host" />
      </div>

      <template v-if="data">
        <p class="live-board__label">Board data</p>
        <pre class="live-board__data">{{ board || '—' }}</pre>
      </template>
    </div>

    <div class="live-board__code">
      <slot />
    </div>
  </div>
</template>
