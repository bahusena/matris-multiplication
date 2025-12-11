function matrisCarpma(matrixA, matrixB) {
    const result = [];
    for (let i = 0; i < 4; i++) { result[i] = [];// satır
    for (let j = 0; j < 4; j++) {let sum = 0;//sütun
    for (let k = 0; k < 4; k++) { // a nın satırını b nin sütununda gezdir
    sum += matrixA[i][k] * matrixB[k][j];
            }
 result[i][j] = sum;
        }
    }
    return result;
}


function idAl(prefix) {
    const matrix = [];
    for (let i = 0; i < 4; i++) { matrix[i] = [];
 for (let j = 0; j < 4; j++) {
    const inputId = `${prefix}${i}${j}`;
    const value = document.getElementById(inputId).value;
     matrix[i][j] = parseFloat(value);//- sayılarda girilebilir!! int kullanma
        }
    }
    return matrix;
}


function sonucYazdır(matrix, prefix) { //valueyle htmlden aldık idleri,prefix a,b kısmı için
    for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
const inputId = `${prefix}${i}${j}`;
 document.getElementById(inputId).value = matrix[i][j];
        }
    }
}

//düğmeye bastıktan sonra
document.getElementById("carpButton").onclick = function() {
    const matrisA = idAl("a");
    const matrisB = idAl("b");
    const sonuc = matrisCarpma(matrisA, matrisB);
    sonucYazdır(sonuc, "c");
}
document.getElementById("degerAta").onclick = function() {
    function randomDegerAta(prefix) {
for (let i = 0; i < 4; i++) {
for (let j = 0; j < 4; j++) {
    var inputId = `${prefix}${i}${j}`;
    var randomValue = Math.floor(Math.random() * 101);
document.getElementById(inputId).value = randomValue;
            }
        }
    }

    randomDegerAta("a"); 
    randomDegerAta("b"); 
};





