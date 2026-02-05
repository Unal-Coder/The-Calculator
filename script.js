/*Aslında html tarafında bir etiket yazdığım zaman bazen yanında ID falan çıkıyordu ve ben buna anlam veremiyordum. Sanki
böyle class isimlendirme gibi bişey zannediyordum. ama JS çalıştıktan sonra ve getElementbyID komutunu öğrendikten sonra
neden böyle olduğunu çok daha net anladım :).*/

function summation(){
   var value1 = document.getElementById("number1").value;
   var value2 = document.getElementById("number2").value;

   var deger1 = Number(value1);//Aynı C#'taki Console.Readline'nın değişkeni string olarak dönürmesinden dolayı burada'da string bir ifade uygun değişkene döndürülüyor.
   var deger2 = Number(value2);//Aynı C#'taki Console.Readline'nın değişkeni string olarak dönürmesinden dolayı burada'da string bir ifade uygun değişkene döndürülüyor.

   var sum = deger1 + deger2;

   document.getElementById("equality").value = sum;
}

function subtraction(){
    var value1 = document.getElementById("number1").value;
    var value2 = document.getElementById("number2").value;

    var deger1 = Number(value1);//Aynı C#'taki Console.Readline'nın değişkeni string olarak dönürmesinden dolayı burada'da string bir ifade uygun değişkene döndürülüyor.
    var deger2 = Number(value2);//Aynı C#'taki Console.Readline'nın değişkeni string olarak dönürmesinden dolayı burada'da string bir ifade uygun değişkene döndürülüyor.

    var sub = deger1 - deger2;

    document.getElementById("equality").value = sub;
}

function multipication(){
    var value1 = document.getElementById("number1").value;
    var value2 = document.getElementById("number2").value;

    var deger1 = Number(value1);//Aynı C#'taki Console.Readline'nın değişkeni string olarak dönürmesinden dolayı burada'da string bir ifade uygun değişkene döndürülüyor.
    var deger2 = Number(value2);//Aynı C#'taki Console.Readline'nın değişkeni string olarak dönürmesinden dolayı burada'da string bir ifade uygun değişkene döndürülüyor.

    var mul = deger1 * deger2;

    document.getElementById("equality").value = mul;
}

function division(){
    var value1 = document.getElementById("number1").value;
    var value2 = document.getElementById("number2").value;

    var deger1 = Number(value1);//Aynı C#'taki Console.Readline'nın değişkeni string olarak dönürmesinden dolayı burada'da string bir ifade uygun değişkene döndürülüyor.
    var deger2 = Number(value2);//Aynı C#'taki Console.Readline'nın değişkeni string olarak dönürmesinden dolayı burada'da string bir ifade uygun değişkene döndürülüyor.

    var div = deger1 / deger2;

    document.getElementById("equality").value = div;
}
