const boton1 = document.querySelector("#btnA1");
const boton2 = document.querySelector("#btnA2");
const boton3 = document.querySelector("#btnA3");
const boton4 = document.querySelector("#btnA4");
const respuesta1 = document.querySelector("#a1");
const respuesta2 = document.querySelector("#a2");
const respuesta3 = document.querySelector("#a3");
const respuesta4 = document.querySelector("#a4");

boton1.addEventListener("click",function(event){
    let precio = 5.99;
    let cantidad = 3;

    respuesta1.innerHTML = 
        `DATOS INICIALES </br>
        Precio = ${precio}€ </br> 
        Cantidad = ${cantidad} </br>
        Total = ${precio*cantidad}€ </br></br>
        DATOS INCREMENTADOS </br>
        Precio = ${++precio}€ </br>
        Cantidad = ${++cantidad} </br>
        Total = ${precio*cantidad}€ </br></br>`;
});

boton2.addEventListener("click",function(event){
    let edad = 21;
    let tieneCarnet = true;

        respuesta2.innerHTML = 
            `Edad = ${edad} </br>
            ¿Tiene carnet? ${tieneCarnet?"Sí":"No"} </br>
            ¿Puede conducir? ${edad>18 && tieneCarnet?"Sí":"No"}`

});

boton3.addEventListener("click",function(event){
    let x = 5;
    let y = x++;

    respuesta3.innerHTML = 
        `Valor de X = ${x} </br>
        Valor de Y = ${y} </br>`
        x = 5;
        y = ++x;
    respuesta3.innerHTML+= 
        `Nuevo valor de X = ${x} </br>
        Nuevo valor de Y = ${y}</br>`
    respuesta3.innerHTML+=` Cálculo sin paréntesis: </br> x+y*2= ${x+y*2}</br>`
    respuesta3.innerHTML+=`Cálculo con paréntesis: </br> (x+y)*2 = ${(x+y)*2}`
    
});

boton4.addEventListener("click",function(event){
    let texto = "hola";
    let numero = 7;

    respuesta4.innerHTML=
        `Texto = ${texto}</br>
        Número = ${numero}</br>
        Concatenación = ${texto+numero}</br>
        Resultado typeof =  ${typeof (texto+numero)}`
});
