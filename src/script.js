let nome = "Kratos";
let nivelXP = 12082;

if (nivelXP <= 1000) {
  nivelXP = "Ferro";
} else if (nivelXP >= 1001 && nivelXP < 2001) {
  nivelXP = "Bronze";
} else if (nivelXP >= 2001 && nivelXP < 6001) {
  nivelXP = "Prata";
} else if (nivelXP >= 6001 && nivelXP < 7001) {
  nivelXP = "Ouro";
} else if (nivelXP >= 7001 && nivelXP < 8000) {
  nivelXP = "Platina";
} else if (nivelXP >= 8001 && nivelXP < 9000) {
  nivelXP = "Ascendente";
} else if (nivelXP >= 9001 && nivelXP < 10000) {
  nivelXP = "Imortal";
} else {
  nivelXP = "Radiante";
}

console.log(`O Herói de nome ${nome} está no nível ${nivelXP}`);
