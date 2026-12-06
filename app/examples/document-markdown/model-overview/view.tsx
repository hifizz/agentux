"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, BookOpen, ChevronRight, Clock, Coins, File, Fingerprint, Lightbulb, Megaphone, ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import { DocumentPaper, DocumentText } from "../document-markdown";
import { ColumnInfo, CopyId, PageActions } from "./controls";
import type { ModelOverviewData, OverviewLink, SpecPanel, SpecValue } from "./types";
import "./overview.css";

const icons: Record<string, LucideIcon> = { lightbulb: Lightbulb, "arrow-right": ArrowRight, shield: ShieldCheck, lightning: Zap, file: File, coins: Coins, fingerprint: Fingerprint, clock: Clock };

function CardIcon({ name }: { name: string }) {
  const Icon = icons[name];
  if (Icon) return <Icon size={24} strokeWidth={1.65} aria-hidden />;
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" aria-hidden>
    {name === "brain" ? <><path d="M12 3a9 9 0 1 1-9 9M12 6v6l4 3" /><path d="M4 8.5A9 9 0 0 1 8.5 4" strokeDasharray=".9 2.8" /></> :
      name === "sliders" ? <><rect x="4.5" y="4" width="15" height="6.5" rx="3.25" /><circle cx="7.75" cy="7.25" r="3.25" /><rect x="4.5" y="13.5" width="15" height="6.5" rx="3.25" /><circle cx="16.25" cy="16.75" r="3.25" /></> :
      <path d="M3 10h8m-4 0v10M10 5h11m-5.5 0v15" />}
  </svg>;
}

function LinkText({ link, children }: { link: OverviewLink; children?: React.ReactNode }) {
  return <a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{children ?? link.text}</a>;
}

function Hero({ hero, body }: { hero: ModelOverviewData["hero"]; body: string }) {
  const [breadcrumb, playground, ...links] = hero.links;
  return <header className="ov-hero">
    <div className="ov-crumb"><LinkText link={breadcrumb} /><ChevronRight size={12} aria-hidden />模型</div>
    <div className="ov-hero-line">
      <div className="ov-emblem"><Image src={hero.image} alt="" width={28} height={32} unoptimized /></div>
      <div className="ov-heading"><h1>{hero.title} <small className="ov-badge">{hero.badge}</small></h1><p>{hero.tagline}</p></div>
    </div>
    <div className="ov-actions">
      <CopyId value={hero.id} hero />
      <LinkText link={playground}>{playground.text}<ArrowUpRight size={14} aria-hidden /></LinkText>
      <PageActions body={body} source={hero.source} chat={hero.chat} />
    </div>
    <nav className="ov-links" aria-label="发布资源">{links.map((link, index) => {
      const Icon = [Megaphone, BookOpen, ArrowRight][index] ?? File;
      return <LinkText key={link.href} link={link}><Icon size={14} aria-hidden />{link.text}</LinkText>;
    })}</nav>
    <dl className="ov-metrics">{hero.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}<small>{metric.unit}</small></dd></div>)}</dl>
  </header>;
}

function Comparison({ data }: { data: ModelOverviewData["comparison"] }) {
  return <div className="ov-table-scroll" tabIndex={0} role="region" aria-label={data.title}>
    <table aria-label={data.title}>
      <thead><tr>{data.headers.map((label, i) => <th key={label} scope="col"><span>{label}{i > 0 && <ColumnInfo label={label} text={data.tips[i - 1].text} />}</span></th>)}</tr></thead>
      <tbody>{data.rows.map((row) => <tr key={row.name}>
        <th scope="row"><span>{row.href ? <a href={row.href}>{row.name}</a> : row.name}{row.badge && <small className="ov-badge">{row.badge}</small>}</span></th>
        {row.values.map((value, i) => <td key={data.headers[i + 1]}>{i === 5 ? <code>{value}</code> : value}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

function Value({ field }: { field: SpecValue }) {
  if (field.copy) return <CopyId value={field.text} />;
  if (field.href) return <a href={field.href}>{field.text}</a>;
  if (field.code) return <code className="ov-code">{field.text}</code>;
  return <span>{field.text}</span>;
}

function Panel({ panel }: { panel: SpecPanel }) {
  return <div className="ov-panel">
    <h3>{panel.title}</h3>
    <div className="ov-panel-body"><dl>{panel.rows.map((row) => <div className="ov-row" key={row.label.text}>
      <dt><Value field={row.label} /></dt>
      <dd>{row.values.length === 1 ? <Value field={row.values[0]} /> : <span className="ov-platforms">{row.values.map((field) => <Value key={field.text} field={field} />)}</span>}</dd>
    </div>)}</dl>{panel.footer && <div className="ov-panel-foot"><LinkText link={panel.footer} /></div>}</div>
  </div>;
}

function Cards({ cards }: { cards: ModelOverviewData["groups"][number]["cards"] }) {
  return <div className="ov-cards">{cards.map((card) => {
    return <a className="ov-card" key={card.href} href={card.href} target={card.external ? "_blank" : undefined} rel={card.external ? "noreferrer" : undefined}>
      <CardIcon name={card.icon} />
      <span className="ov-card-title">{card.text}{card.external && <ArrowUpRight size={15} aria-hidden />}</span>
      <span className="ov-card-description">{card.description}</span>
    </a>;
  })}</div>;
}

export function ModelOverview({ id, body, data }: { id: string; body: string; data: ModelOverviewData }) {
  return <DocumentPaper id={id} className="ov-paper">
    <Hero hero={data.hero} body={body} />
    {body.split(/^## /m).slice(1).map((section) => {
      const end = section.indexOf("\n");
      const title = section.slice(0, end);
      const cards = data.groups.find((group) => group.title === title);
      let content;
      if (title === data.comparison.title) content = <Comparison data={data.comparison} />;
      else if (title === data.specs.title) content = <div className="ov-specs">{[data.specs.panels.slice(0, 2), data.specs.panels.slice(2)].map((column) => <div key={column[0].title}>{column.map((panel) => <Panel key={panel.title} panel={panel} />)}</div>)}</div>;
      else if (cards) content = <Cards cards={cards.cards} />;
      else content = <DocumentText>{section.slice(end + 1).trim()}</DocumentText>;
      return <section className="ov-section" key={title}>
        <div className="dm-prose"><h2>{title}</h2></div>
        {content}
      </section>;
    })}
    <a className="ov-source" href={data.hero.source}>查看原文</a>
  </DocumentPaper>;
}
