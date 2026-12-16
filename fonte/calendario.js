/* ===== Calendário escolar: atualizar uma vez por ano (julho), quando sai o despacho ===== */
const CALENDARIOS={
 "2026/2027":{fonte:"Despacho n.º 8368/2024",inicio:"2026-09-11",
  fim:{10:"2027-06-11",11:"2027-06-04",12:"2027-06-04"},
  natal:["2026-12-16","2027-01-01"],carnaval:["2027-02-08","2027-02-10"],pascoa:["2027-03-22","2027-04-02"],
  periodos:[["2026-09-11","2026-12-15"],["2027-01-04","2027-03-19"],["2027-04-05",null]],
  /* previsão: data a partir da qual se avisa, por ano (sem valor = fim do ano letivo) */
  aviso:{11:"2027-05-30",12:"2027-03-19"}}
};
const MUNICIPAL="06-24"; /* feriado municipal da Sertã */
