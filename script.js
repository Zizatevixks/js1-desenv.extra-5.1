/* Aqui, estou alterando o conteúdo do H1 */

elementoH1 = document.querySelector("h1");
elementoH1.innerText = "Esse título foi definido através da propriedade innerText";
console.log(elementoH1);

/* Aqui, estou alterando o conteúdo da tag "a" */

elementoA = document.querySelector("a");
elementoA.innerText = "Link para o site da PROZ";
console.log(elementoA);

/* Aqui, estou alterando o conteúdo da tag "ul" */

let elementoUL = document.querySelector("ul");

elementoUL.innerHTML = `
<p> Alteração feita na tag ul</p>

<ul>
    <li>Esse é o elemento 01 </li>
    <li>Esse é o elemento 02 </li>
    <li>Esse é o elemento 03 </li>
</ul>
`

console.log(elementoUL.innerHTML);

let elementoOL = document.querySelector("ol");

elementoOL.innerHTML = `
    <p>Redes sociais da Proz</p>    

    <ol>
        <li><a href="https://www.instagram.com/prozeducacaobr/">Instagram</a></li>
        <li><a href="https://www.facebook.com/prozeducacaobr">Facebook</a></li>
        <li><a href="https://www.linkedin.com/school/prozeducacao/">LinkedIn</a></li>
    <ol/>
`

console.log(elementoOL.innerHTML);