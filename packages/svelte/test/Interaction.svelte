<script lang="ts">
  import { Avatar, Choice, Dialog, Item, Switch, Tabs, TagInput } from '../src/lib/index.ts';

  let checked = $state(false);
  let value = $state('d');
  let place = $state<string>();
  let days = $state<string[]>(['mon']);
  let open = $state(true);
  let busy = $state(true);
  let pressed = $state(0);
  let tags = $state<string[]>([]);
  let pending = $state('');
</script>

<Switch aria-label="通知" bind:checked />
<output data-testid="checked">{checked}</output>
<Tabs label="期間" items={[{ value: 'd', label: '日' }, { value: 'm', label: '月' }, { value: 'y', label: '年' }]} bind:value />
<output data-testid="value">{value}</output>
<Choice title="Home" name="place" value="home" bind:group={place} />
<Choice title="Office" name="place" value="office" bind:group={place} />
<output data-testid="place">{place}</output>
<Choice type="checkbox" title="Mon" value="mon" bind:group={days} />
<Choice type="checkbox" title="Tue" value="tue" bind:group={days} />
<output data-testid="days">{days.join()}</output>
<Choice type="checkbox" title="Alone" checked />
<button type="button" onclick={() => (busy = false)}>done</button>
<button type="button" onclick={() => (place = 'home')}>reset place</button>
<Dialog bind:open title="Log" closable {busy}>text</Dialog>
<Item title="Stretch" onPress={() => pressed++} />
<output data-testid="pressed">{pressed}</output>
<Avatar src="/gone.png" name="noba" />
<TagInput aria-label="Tags" bind:value={tags} normalize={(all) => all.map((t) => t.toLowerCase())} onPendingChange={(t) => (pending = t)} />
<output data-testid="tags">{tags.join()}</output>
<output data-testid="pending">{pending}</output>
