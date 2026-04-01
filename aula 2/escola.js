function calcularMedia(){
    //criar uma referência aos elementos da página//
    var inNome = document.getElementById("inNome");
     var inNota1 = document.getElementById("inNota1");
       var inNota2 = document.getElementById("inNota2");
       var outSituacao = document.getElementById("outSituacao");
      var  outMedia = document.getElementById("outMedia");
      
      //Obtém os conteúdos dos campos de edição da página//
      var nome = inNome.value;
      var nota1 = Number(inNota1.value);
      var nota2 = Number (inNota2.value);

      //calcula a média
      var media = (nota1+nota2)/2;
 
      //apresenta a média (altera o conteúdo do elemento outMedia)//
      outMedia.textContent = "Média das Notas: " +media.toFixed(1);

      //Criar condição
      if (media >=5){
        outSituacao.textContent = "Parabéns !" + nome +"! Você foi aprovado(a)";
        outSituacao.style.color="blue";
      }else{
      outSituacao.textContent="Ops" + nome +"...Que pena,você foi reprovado(a)";
      outSituacao.style.color="red";

      //criar uma referência ao elemento btResultado(botão)//

      }  
    
}
//criar uma referência ao elemento btResultado(botão)//
var btResultado =document.getElementById ("btResultado");
      //registro de um evento associado ao botão, para carregar uma função//                         
btResultado.addEventListener("click",calcularMedia);