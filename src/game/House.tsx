import { Icon } from '../components/Icon'

export function House({color, icon}: {color:string; icon:string}) {
  return <svg className="house" viewBox="0 0 100 68" aria-hidden="true">
    <path d="M13 30h74v34H13z" fill="#342244"/>
    <path d="M17 31h66v28H17z" fill="#ffe7b4"/>
    <path d="M20 33h60v6H20zM20 54h60v5H20z" fill="#e2a479"/>
    <path d="M20 32h5v30h-5zm55 0h5v30h-5z" fill="#8e5b65"/>
    <path d="M5 33v-6h7v-7h7v-7h9V6h44v7h9v7h7v7h7v6z" fill="#342244"/>
    <path d="M11 29h78v-4h-7v-7h-8v-7H26v7h-8v7h-7z" fill={color}/>
    <path d="M22 19h56M15 26h70M34 11v8m32-8v8M27 19v7m46-7v7" stroke="#452548" opacity=".4" strokeWidth="2"/>
    <path d="M25 15h13m24 0h13M18 23h12m40 0h12" stroke="#fff8e8" opacity=".55" strokeWidth="2"/>
    <path d="M37 31V16l5-5h16l5 5v15z" fill="#fff2c7" stroke="#342244" strokeWidth="3"/>
    <svg x="40" y="12" width="20" height="20" color="#49305d"><Icon name={icon}/></svg>
  </svg>
}
