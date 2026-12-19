'use client'
import {useEffect,useState} from 'react'
import i from './info.json'
const path='/'+i.slug+'/',phone='tel:+'+i.number,wa='https://wa.me/'+i.number+'?text='
function Logo(){return <a className="logo" href="#inicio"><svg width="37" height="42" aria-hidden viewBox="0 0 40 44"><path d="M4 12h30m-32 9h28M0 30h26" stroke="currentColor" strokeWidth="6"/></svg><span>{i.brand}<small>{i.subtitle}</small></span></a>}
export default function Home(){
 const [play,set]=useState(false),[topic,choose]=useState(0),[district,locate]=useState(''),[note,write]=useState('')
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)'),sync=()=>set(!m.matches);sync();m.addEventListener('change',sync);return()=>m.removeEventListener('change',sync)},[])
 useEffect(()=>{const vs=document.querySelectorAll('video');vs.forEach(v=>play?v.play().catch(()=>set(false)):v.pause())
 const item=document.querySelector('.portrait'),move=()=>{item.style.transform=play?'translateY('+Math.max(-30,Math.min(30,(innerHeight/2-item.parentNode.getBoundingClientRect().top)*.065))+'px)':'none'}
 move();if(play)addEventListener('scroll',move,{passive:true});return()=>removeEventListener('scroll',move)},[play])
 const message='Olá, '+i.brand+'! Gostaria de consultar atendimento. Assunto: '+i.topics[topic]+'.'+(district.trim()?' Modelo e ano: '+district.trim()+'.':'')+(note.trim()?' '+note.trim():'')
 return <main className={play?'on':'off'}>
 <header><Logo/><nav><a href="#assuntos">Serviços</a><a href="#regiao">Localização</a><a href="#duvidas">Dúvidas</a></nav><a className="phone" href={phone}>Ligar agora ↗</a></header>
 <button className="pause" onClick={()=>set(!play)}><span aria-hidden>{play?'Ⅱ':'▶'}</span> {play?'Pausar':'Retomar'} movimento</button>
 <section id="inicio"><div className="scene"><video muted loop playsInline preload="metadata" poster={path+'cover.webp'} src={path+'scene.mp4'} aria-hidden/></div>
 <h1>{i.headline}</h1><div className="pitch"><p>{i.lead}</p><a href="#pedido" className="cta">Consultar horário <span>↗</span></a></div>
 <div className="place"></div></section>
 <section id="assuntos"><h2>Motivo do contato</h2><div className="requests">{i.topics.map((t,k)=><a key={t} className="row" href="#pedido" onClick={()=>choose(k)}><b>0{k+1} ↗</b><strong>{t}</strong><em>{i.tip[k]}</em></a>)}</div></section>
 <section id="atendimento"><video src={path+'story.mp4'} muted loop playsInline poster={path+'cover.webp'} aria-hidden/><article><small>Conte o que mudou</small><h2>{i.story}</h2><p>{i.paragraph}</p><a className="cta" href="#pedido">Descrever o problema ↘</a></article></section>
 <section id="regiao"><div className="still"><img className="portrait" alt="" src={path+'detail.webp'}/></div><article><h2>Oficina no Centro</h2><p>{i.address} · Taubaté</p><a className="cta" href={i.maps} target="_blank" rel="noreferrer">Traçar rota ↗</a></article></section>
 <section id="pedido" className="split"><div><small>Consulta pelo WhatsApp</small><h2>Fale com a oficina</h2><p>Prepare o pedido aqui e revise a mensagem no WhatsApp antes de enviar.</p></div>
 <div><label>Assunto<select value={topic} onChange={e=>choose(Number(e.target.value))}>{i.topics.map((t,k)=><option key={t} value={k}>{t}</option>)}</select></label>
 <label>Modelo e ano<input value={district} onChange={e=>locate(e.target.value)} maxLength="70" placeholder="Ex. Onix 2018"/></label>
 <label>{i.detail}<textarea value={note} onChange={e=>write(e.target.value)} maxLength="480" placeholder={i.tip[topic]} /></label>
 <a className="cta" target="_blank" rel="noreferrer" href={wa+encodeURIComponent(message)}>Abrir WhatsApp <span>↗</span></a></div></section>
 <section id="duvidas"><h2>Antes da visita</h2><div><article><h3>Preciso marcar?</h3><p>Ligue antes de ir à oficina para consultar horários e disponibilidade para o seu veículo.</p></article><article><h3>Como pedir um orçamento?</h3><p>Envie o modelo e o ano do carro. Confirme com a equipe se o orçamento depende de uma avaliação presencial.</p></article><article><h3>O que levar?</h3><p>Se tiver o histórico de manutenção, pergunte se vale a pena levar os registros à oficina.</p></article></div></section>
 <section id="contato"><small>Contato direto</small><div><a href={phone}>{i.phone} ↗</a><a href={wa+encodeURIComponent('Olá, gostaria de consultar os horários da oficina.')}>WhatsApp ↗</a></div><h2>Auto Service</h2><p>Taubaté, SP · Prévia independente · Imagens ilustrativas</p></section></main>}
