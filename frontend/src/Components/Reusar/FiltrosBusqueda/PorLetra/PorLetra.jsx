
import { useState } from "react";
import style from './PorLetra.module.css'
const FiltroLetra = () => {
    

    return(
        <div class={style.container}>
            <ul class={style.alphabet}>
                <li class={style.button}>A</li>
                <li class={style.button}>B</li>
                <li class={style.button}>C</li>
                <li class={style.button}>D</li>
                <li class={style.button}>E</li>
                <li class={style.button}>F</li>
                <li class={style.button}>G</li>
                <li class={style.button}>H</li>
                <li class={style.button}>I</li>
                <li class={style.button}>J</li>
                <li class={style.button}>K</li>
                <li class={style.button}>L</li>
                <li class={style.button}>M</li>
                <li class={style.button}>N</li>
                <li class={style.button}>O</li>
                <li class={style.button}>P</li>
                <li class={style.button}>Q</li>
                <li class={style.button}>R</li>
                <li class={style.button}>S</li>
                <li class={style.button}>T</li>
            </ul>
            
            <div class={style.buttons}>
                <button class={style.button}>Por Genero</button>
                
            </div>
        </div>
    )
}

export default FiltroLetra;