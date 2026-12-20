'use client'
import {useState,useEffect} from 'react'
import {Request,useMotion,path,tel} from './contact'
import i from './info.json'
const photos=['8985456','shot7','8986040','shot4']
export default function Home(){
 const [topic,pick]=useState(0),[motion,control]=useMotion()
 useEffect(()=>{let obs=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('entered',e.isIntersecting)),{threshold:.09})
 document.querySelectorAll('.shelf,.panel').forEach(e=>obs.observe(e));return()=>obs.disconnect()},[])
 return <main className={motion}>{control}
 <header><a className="logo" href="#inicio">Auto Service<small>Taubaté</small></a><nav><a href="#assuntos">Oficina</a><a href="#regiao">Como chegar</a><a href="#pedido">Agendamento</a></nav><a className="phone" href={tel}>Ligar ↗</a></header>
 <section id="inicio"><video muted loop playsInline src={path+'garage.mp4'} poster={path+'shot1.webp'}/><div><h1>O que mudou<br/> no seu carro?</h1><a className="action" href="#assuntos">Escolha o assunto ↓</a></div></section>
 <section id="assuntos"><div className="label"><h2>Motivo do contato</h2><a href="#pedido">Falar com a oficina ↗</a></div>
 <div className="shelf">{i.topics.map((t,j)=><a className="row" href="#pedido" key={j} onClick={()=>pick(j)} style={{'--i':j}}><figure><img src={path+photos[j]+'.webp'} alt=""/><b>0{j+1}</b></figure><h3>{t} ↗</h3><p>{i.tip[j]}</p></a>)}</div></section>
 <section id="atendimento" className="panel"><video src={path+'story.mp4'} muted loop playsInline poster={path+'shot4.webp'}/><article><h2>Quando começou?</h2><p>O barulho aparece nas curvas ou na partida? Conte em que momento você percebeu a mudança.</p><a className="action" href="#pedido">Descrever o problema ↗</a></article></section>
 <section id="regiao" className="panel"><img src={path+'detail.webp'} alt=""/><article><h2>Centro de Taubaté</h2><p>{i.address}</p><div><a className="action" href={i.maps}>Traçar rota ↗</a><a className="action" href={tel}>Ligar para a oficina ↗</a></div></article></section>
 <section id="pedido"><div><small>Auto Service / Taubaté</small><h2>Consulte um horário.</h2><p>Informe o modelo e o ano do carro. A oficina confirma a disponibilidade pelo WhatsApp.</p></div><Request choice={topic} select={pick} field="Modelo e ano" example="Ex. Onix 2018"/></section>
 <section id="duvidas"><h2>Antes da visita</h2><div><article><small>01 / Horário</small><h3>Preciso agendar?</h3><p>Consulte a oficina antes de sair de casa para saber quando pode levar o carro.</p></article><article><small>02 / Orçamento</small><h3>Como consultar o custo?</h3><p>Descreva o sintoma e pergunte se o orçamento exige avaliação presencial.</p></article><article><small>03 / Histórico</small><h3>O que levar?</h3><p>Se tiver registros de manutenção, pergunte se vale a pena levar os documentos na visita.</p></article></div></section>
 <section id="contato"><div><a href={tel}>{i.phone} ↗</a><a href="#pedido">WhatsApp ↑</a><a href={i.maps}>Google Maps ↗</a></div><strong>Auto Service</strong><small>Taubaté • SP · Prévia independente com imagens ilustrativas</small></section></main>}
