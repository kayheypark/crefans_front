'use client';
import Link from 'next/link';
import {useState} from 'react';
import type {ServiceNotice} from '@/types/crefans-common';
import Icon from './Icon';
import s from './creator-notices.module.css';

export function CreatorNotices({notices}:{notices:ServiceNotice[]}){
  const [query,setQuery]=useState('');
  const searchable=notices.length>1;
  const visible=searchable?notices.filter(n=>n.title.includes(query.trim())):notices;
  return <section className={s.page}>
    <header><h1>크리에이터 공지</h1><span>총 {notices.length}건</span></header>
    {searchable&&<label className={s.search}><Icon name="search" width={17} height={17}/><input value={query} onChange={e=>setQuery(e.target.value)} aria-label="공지 제목 검색" placeholder="공지 제목 검색"/></label>}
    <ul>{visible.map(n=><li key={n.id}><Link href={`/service/notices/${encodeURIComponent(n.id)}`}>
      <div>{n.pinned&&<small>중요</small>}<h2>{n.title}</h2><time dateTime={n.date}>{n.date}</time></div>
      <Icon name="chevron" width={16} height={16} aria-hidden="true"/>
    </Link></li>)}</ul>
    {!visible.length&&<p>{notices.length?'검색 결과가 없어요.':'아직 등록된 공지가 없어요.'}</p>}
  </section>;
}
