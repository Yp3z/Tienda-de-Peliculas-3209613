import './App.css'
import { User } from './components/User'

export const App = () => {
  return (

<> 
<div className="circle"></div>


<h1>Tarjeta de Usuario ^_^</h1>

<User image="./coso1.jpeg" nombre="Mr. Goldenfold" estado="Alive"/>
<User image="./coso2.jpeg" nombre="Michael Jenkins" estado="Dead"/>
<User image="./coso3.jpeg" nombre="Gotron Pilot" estado="Dead"/>

<p style={{fontSize: "2rem", color: "green", textDecoration: "underline"}}>Hola React</p>
<p>Hola JavaS</p>
<button>Enviar</button>

</>   
  )
}

