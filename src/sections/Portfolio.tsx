import { Icon } from '../components/Icon'
import type { Message } from '../components/Dialog'
import { Sprite } from '../game/Sprites'
import { chapters, hobbies, profile, quests, skills, values } from '../data/content'
import type { ReactNode } from 'react'

function SectionTitle({ id, label, title, icon }: {id:string; label:string; title:string; icon:string}) {
  return <header className="section-title"><span className="section-icon"><Icon name={icon}/></span><div><h2 id={id + "-title"}>{label}</h2><p>{title}</p></div></header>
}

function Panel({id, className, children}: {id:string; className:string; children:ReactNode}) {
  return <section id={id} aria-labelledby={id + "-title"} tabIndex={-1} className={`panel ${className}`}>{children}</section>
}

export function Portfolio({ open }: {open:(message:Message)=>void}) {
  return <div className="portfolio-grid">
    <Panel id="home" className="home-panel">
      <SectionTitle id="home" label="ADVENTURER PROFILE" title="冒険者プロフィール" icon="home"/>
      <div className="identity"><div className="portrait"><Sprite kind="hero"/></div><div><h3>Nika-san</h3><p>{profile.role}</p><span className="badge">◎ {profile.mbti}</span></div></div>
      <p className="tagline">{profile.tagline}</p>
      <div className="intro">{profile.intro.map(line => <p key={line}>{line}</p>)}</div>
      <ul className="chips">{profile.traits.map(trait => <li key={trait}>{trait}</li>)}</ul>
    </Panel>
    <Panel id="lab" className="lab-panel">
      <SectionTitle id="lab" label="SKILL INVENTORY" title="技術スキル" icon="flask"/>
      <div className="inventory">
        {skills.map(group => <details key={group.title} className="skill-group" open={group.title === 'Backend' || group.title === 'Generative AI'}>
          <summary><span className="skill-icon" style={{backgroundColor:group.color}}><Icon name={group.icon}/></span>{group.title}</summary>
          <div className="skill-items">{Object.entries(group.items).map(([title, description]) => <button key={title} onClick={() => open({title, eyebrow:group.title, content:<p>{description}</p>})}>{title}</button>)}</div>
        </details>)}
      </div>
    </Panel>
    <Panel id="guild" className="guild-panel">
      <SectionTitle id="guild" label="CAREER QUEST" title="ギルドの冒険記録" icon="flag"/>
      <ol className="timeline">{chapters.map(([title,date,role,description,icon], index) => <li key={title} className="chapter">
        <details><summary>
          <span className="chapter-icon"><Icon name={icon}/></span>
          <span className="chapter-date">{date}</span>
          <span className="chapter-role">{role}</span>
          <span className="chapter-name">{title}</span>
          {index === chapters.length - 1 && <span className="badge current">CURRENT JOB</span>}
        </summary><p>{description}</p></details>
      </li>)}</ol>
    </Panel>
    <Panel id="forge" className="forge-panel">
      <SectionTitle id="forge" label="FEATURED QUESTS" title="主な開発・組織改善の実績" icon="anvil"/>
      <div className="quest-grid">{quests.map((quest,index) => <button className="quest-card" key={quest.title} onClick={() => open({
        title:quest.title, eyebrow:`QUEST 0${index + 1}`, content:<><p>{quest.detail}</p><dl><dt>担当領域</dt><dd>{quest.role}</dd><dt>関連技術・領域</dt><dd>{quest.tech.join(' / ')}</dd></dl></>,
      })}>
        <span className={`quest-art art-${index}`}><span aria-hidden="true">✦</span><Icon name={quest.icon}/><span aria-hidden="true">✧</span></span>
        <span className="quest-copy"><span className="eyebrow">QUEST 0{index + 1}</span><strong>{quest.title}</strong><span>{quest.summary}</span></span>
        <span className="quest-arrow" aria-hidden="true">▸</span>
      </button>)}</div>
    </Panel>
    <Panel id="inn" className="inn-panel">
      <SectionTitle id="inn" label="THE ADVENTURER'S INN" title="趣味・価値観" icon="moon"/>
      <div className="inn-grid"><div><h3>趣味</h3><ul className="chips">{hobbies.map(hobby => <li key={hobby}>{hobby}</li>)}</ul></div>
      <div><h3>大切にしている価値観</h3><ul className="values">{values.map(value => <li key={value}>{value}</li>)}</ul></div></div>
    </Panel>
  </div>
}
