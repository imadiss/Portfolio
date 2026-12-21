import { useLanguage } from '../../language'
import { useState } from 'react'

const joins = [
  {
    label: 'Sparse matches', left: 500, matches: '500', nested: '21.241', indexed: '1.036',
    reads: ['1,000,000', '2,500'],
    result: 'The indexed join was about 20× faster. After one pass to build the index, only 500 matching records needed direct reads.'
  },
  {
    label: 'One left row', left: 1, matches: '1', nested: '0.043', indexed: '0.484',
    reads: ['2,000', '2,001'],
    result: 'A single scan was cheaper. The indexed lookup took 0.010 ms, but building the index first took 0.474 ms.'
  },
  {
    label: 'Every pair matches', left: 100, matches: '200,000', nested: '16.148', indexed: '176.734',
    reads: ['200,000', '202,000'],
    result: 'The nested loop won. Sequential scans loaded 3,200 blocks of up to 64 rows. Indexed access fetched 200,000 individual records and skipped no matches.'
  }
]

export function MiniSGBD(){
  const { t, fr } = useLanguage()
  const [scenario, setScenario] = useState(0)
  const run = joins[scenario]
  const number = value => fr ? value.replaceAll(',', ' ').replace('.', ',') : value
  return <>
    <h3>{t('hashIndex')}</h3>
    <p>{t('indexScan')} <code>HashMap&lt;Integer, List&lt;Long&gt;&gt;</code>{t('indexKeys')}</p>
    <p>{t('indexLookup')} <code>RandomAccessFile.seek()</code> {t('indexOffset')}</p>
    <figure className="benchmark">
      <figcaption>{t('joinBench')}</figcaption>
      <div role="group" aria-label={t('workload')}>
        {joins.map(({label},i)=><button key={label} aria-pressed={i===scenario} onClick={()=>setScenario(i)}>{t(label)}</button>)}
      </div>
      <div aria-live="polite">
        <p>{run.left} {t('leftRows')} {number(run.matches)} {t('rowsOut')}</p>
        <table>
          <thead><tr><th>{t('plan')}</th><th>{t('rightRead')}</th><th>{t('time')}</th></tr></thead>
          <tbody>
            <tr><th scope="row">{t('nested')}</th><td>{number(run.reads[0])}</td><td>{number(run.nested)} ms</td></tr>
            <tr><th scope="row">{t('hash')}</th><td>{number(run.reads[1])}</td><td>{number(run.indexed)} ms</td></tr>
          </tbody>
        </table>
        <p>{t(run.result)}</p>
      </div>
      <small>{t('indexBuild')}</small>
    </figure>
    <h3>{t('execution')}</h3>
    <p>{t('operators')} <code>open</code>, <code>next</code> {t('and')} <code>close</code>{t('storageTests')}</p>
    <p>{t('buffer')}</p>
    <h3>{t('indexChoice')}</h3>
    <p>{t('bTree')}</p>
  </>
}

const tools = [
  ['list_sources', 'Inspect the indexed collections and their page and passage counts.'],
  ['search_documentation', 'Run hybrid retrieval with an optional source filter and a result limit.'],
  ['get_chunk', 'Read an indexed passage by ID and inspect its source.'],
  ['get_document_chunks', 'Page through the indexed passages for a documentation URL.']
]

export function DocOps(){
  const { t, fr } = useLanguage()
  return <>
    <h3>{t('interfaces')}</h3>
    <p>{t('retrieval')}</p>
    <h3>Model Context Protocol (MCP)</h3>
    <p>{t('mcp')}</p>
    <dl className="mcp-tools">{tools.map(([name,description])=>
      <div key={name}><dt><code>{name}</code></dt><dd>{t(description)}</dd></div>)}</dl>
    <a href="./docops-mcp.png" target="_blank" rel="noopener noreferrer">
      <img src="./docops-mcp.png" loading="lazy" alt={t('mcpAlt')}/>
    </a>
    <h3>{t('routing')}</h3>
    <p>{t('agent')}</p>
    <a href="./docops.png" target="_blank" rel="noopener noreferrer">
      <img src="./docops.png" alt={t('docopsAlt')}/>
    </a>
    <figure className="benchmark">
      <figcaption>{t('evaluation')}</figcaption>
      <table>
        <thead><tr><th>{t('method')}</th><th>Hit@1</th><th>MRR@10</th></tr></thead>
        <tbody>
          <tr><th scope="row">BM25</th><td>{fr ? '71,21 %' : '71.21%'}</td><td>{fr ? '0,8091' : '0.8091'}</td></tr>
          <tr><th scope="row">Granite</th><td>{fr ? '77,27 %' : '77.27%'}</td><td>{fr ? '0,8443' : '0.8443'}</td></tr>
          <tr><th scope="row">{t('hybrid')}</th><td>{fr ? '86,36 %' : '86.36%'}</td><td>{fr ? '0,9125' : '0.9125'}</td></tr>
        </tbody>
      </table>
      <p>{t('hitRate')}</p>
    </figure>
    <p>{t('recall')}</p>
    <h3>{t('testing')}</h3>
    <p>{t('debug')}</p>
  </>
}
