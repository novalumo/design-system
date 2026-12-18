<script lang="ts">
  import { Switch, Tabs } from '../src/lib/index.ts';

  let checked = $state(false);
  let value = $state('d');
</script>

<Switch aria-label="通知" bind:checked />
<output data-testid="checked">{checked}</output>
<Tabs label="期間" items={[{ value: 'd', label: '日' }, { value: 'm', label: '月' }, { value: 'y', label: '年' }]} bind:value />
<output data-testid="value">{value}</output>
