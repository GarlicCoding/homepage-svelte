<script lang="ts">
  import { profile } from '../data'
</script>

<h2 class="title">프로필</h2>
<table>
  <tbody>
    {#each profile as row (row.label)}
      <tr>
        <th scope="row">{row.label}</th>
        <td>{row.value}</td>
      </tr>
    {/each}
  </tbody>
</table>

<style>
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 15px;
  }

  th {
    width: 110px;
    text-align: left;
    color: var(--muted);
    font-weight: 400;
    padding: 10px 0;
    border-bottom: 1px dotted var(--line);
    vertical-align: top;
  }

  td {
    padding: 10px 0;
    border-bottom: 1px dotted var(--line);
  }

  @media (max-width: 480px) {
    th {
      width: 90px;
    }
  }
</style>
