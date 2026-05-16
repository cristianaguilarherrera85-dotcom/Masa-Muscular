function buscar(){
    iden = document.getElementById("iden").value;
    nom = document.getElementById("nom").value;
    estatu = parseFloat(document.getElementById("estatu").value);
    if (estatu > 3) {
        estatu = estatu / 100;
    }
    peso = document.getElementById("peso").value;
    IMC = peso /( estatu * estatu);

alert("\n" + "**************************************************"  +
      "\n" + "*************** DATOS DEL PACIENTE ****************" +
      "\n" + "**************************************************"  +
        "\n" + "Su identificación es: " + iden +
        "\n" + "Su nombre es: " + nom +
        "\n" + "Su estatura es: " + estatu +
        "\n" + "Su peso en kilogramos es: " + peso +
        "\n" + "**************************************************"  +
        "\n" + "******************* INDICE IMC *******************" +
        "\n" + "**************************************************"  +
        "\n" + "Su índice de masa corporal es: " + IMC.toFixed(2) +
        "\n" + "**************************************************"  
        
)    


}