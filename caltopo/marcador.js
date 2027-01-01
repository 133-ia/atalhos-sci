
// ===== Simbologia do CalTopo =====
// Cada marcador sai com: cor, icone (nome do arquivo de imagem) e significado em português.
// Ícones de cor fixa (evacuação, USAR, ICS/incêndio) não levam cor no nome; os demais levam a cor mais próxima da paleta do CalTopo.
var PALETA = [[0, 0, 0], [192, 192, 192], [255, 0, 0], [255, 170, 0], [240, 240, 0], [0, 205, 0], [0, 0, 255], [0, 154, 255], [162, 0, 255]];
var COR_FIXA = /^(evac|reference|usar|assignment|airops|coms|logs|ops|repair|safety|water|retardant|pre|defensible|nondefensible)-|^(cp|clue|heatsource|fire-hotspot|heatsource-outside|spot|fire|safetyzone|irdownlink|medevac-site|firstaid|lookout|warning|aerial-ignition|rangerstation|gate)$/;
var COM_COR = /^(point|ring|target[123]|arrow[0-4]|pin|placemark2|flag-[12]|circle-([a-z]|[1-9]|10))$/;   // além dos de recreação, que estão em SIGNIFICADOS
var SIGNIFICADOS = {};
(
  'evac-knocked=Casa avisada (sem esperar resposta)|evac-noresponse=Casa sem resposta (voltar)|evac-evacuating=Sa' +
  'indo de casa (evacuando)|evac-assistance=Precisa de ajuda|evac-staying=Permanece no local|evac-animal=Animal s' +
  'em dono no local|evac-noaccess=Casa sem acesso|evac-noresidence=Não há moradia|reference-firestation=Quartel d' +
  'e bombeiros|reference-hospital=Hospital|reference-residentonly=Acesso só para moradores|reference-softclosure=' +
  'Interdição parcial|reference-hardclosure=Interdição total|reference-bridge=Ponte|reference-gate=Porteira|refer' +
  'ence-landmark=Ponto de referência|reference-other=Referência|reference-valueatrisk=Bem em risco|usar-1=Estrutu' +
  'ra sem dano|usar-2=Estrutura danificada|usar-3=Estrutura comprometida|usar-4=Estrutura destruída|usar-5=Pessoa' +
  ' assistida|usar-6=Pessoa evacuada|usar-7=Pessoa resgatada|usar-8=Acompanhamento necessário|usar-9=Vítima detec' +
  'tada|usar-10=Vítima confirmada|usar-11=Corpo encontrado|usar-12=Corpo retirado|usar-13=Abrigado no local|usar-' +
  '14=Ocorrência com animal|usar-animal-evacuation=Evacuação de animal|usar-15=Incêndio|usar-16=Produto perigoso|' +
  'usar-17=Busca direcionada|usar-searched-per-roe=Busca concluída|usar-18=Inundação / nível da água|usar-other-h' +
  'azard=Outro perigo|usar-situation-update=Atualização da situação|usar-casualty-collection-point=Ponto de reuni' +
  'ão de vítimas|usar-19=Pouso de helicóptero|usar-20=Via bloqueada|usar-21=Marcação 21|usar-22=Marcação 22|usar-' +
  '23=Marcação 23|usar-24=Marcação 24|usar-search-recon=Reconhecimento|usar-search-hasty=Busca rápida|usar-search' +
  '-primary=Busca primária|usar-search-secondary-low=Busca secundária (baixa)|usar-search-secondary-high=Busca se' +
  'cundária (alta)|cp=Posto de Comando|clue=Vestígio|heatsource=Origem do fogo|fire-hotspot=Foco de calor|heatsou' +
  'rce-outside=Calor fora da linha|spot=Foco secundário|fire=Local de incêndio|assignment-division=Limite de divi' +
  'são|assignment-branch=Limite de setor|assignment-zone=Limite de zona|airops-hazard=Perigo aéreo|airops-airport' +
  '=Aeroporto|airops-checkpoint=Ponto de controle aéreo|airops-dip=Ponto de captação de água|airops-helibase=Heli' +
  'base|airops-mrb=Base de retardante|airops-sling=Carga externa|airops-unimproved=Pouso não preparado|coms-repea' +
  'ter=Repetidora de rádio|coms-wifi=Internet sem fio|coms-wx=Estação meteorológica|logs-camp=Acampamento|logs-cl' +
  'osure=Interdição|logs-droppoint=Ponto de entrega|logs-medical=Posto médico|logs-staging=Área de espera|ops-loo' +
  'kout=Observador|repair-cleanup=Reparo: limpeza|repair-culvert=Reparo: bueiro|repair-dozerpush=Reparo: aterro d' +
  'e trator|repair-fencecut=Reparo: cerca cortada|repair-hazardtree=Reparo: árvore em risco|repair-landinglogdeck' +
  '=Reparo: pátio de madeira|repair-repairpoint=Ponto de reparo|repair-resourcelocation=Reparo: local do recurso|' +
  'repair-roadrepair=Reparo de via|repair-rtdinavoid=Reparo: retardante em área proibida|repair-streamcrossing=Re' +
  'paro: travessia de arroio|repair-structwrap=Reparo: estrutura protegida|repair-waterdev=Reparo: ponto de água|' +
  'safety-hazard=Perigo|safetyzone=Zona segura|water-watersource=Fonte de água|water-restrictedwatersource=Fonte ' +
  'de água restrita|retardant-pickup=Retirada de retardante|retardant-mudpit=Tanque de retardante|irdownlink=Rece' +
  'pção de imagem térmica|medevac-site=Evacuação médica|firstaid=Primeiros socorros|lookout=Observador|warning=At' +
  'enção|aerial-ignition=Ignição aérea|defensible-standalone=Defensável sem equipe|defensible-prep=Defensável: pr' +
  'eparar e ficar|nondefensible-prep=Não defensável: preparar e sair|nondefensible-rescue=Não defensável: só resg' +
  'ate|rangerstation=Posto de guarda-parque|gate=Portão|pre-hydrant=Hidrante|pre-hydrant-black=Hidrante (tampa pr' +
  'eta)|pre-hydrant-blue=Hidrante (tampa azul)|pre-hydrant-green=Hidrante (tampa verde)|pre-hydrant-orange=Hidran' +
  'te (tampa laranja)|pre-hydrant-red=Hidrante (tampa vermelha)|pre-hydrant-private=Hidrante particular|pre-hydra' +
  'nt-public=Hidrante público|pre-extinguisher=Extintor|pre-electrical-hazard=Perigo elétrico|pre-electrical-vaul' +
  't=Cabine elétrica|pre-electrical-shutoff=Corte de energia|pre-pull-alarm=Acionador de alarme|pre-pull-suppress' +
  'ion=Acionador de supressão|pre-fire-entry=Entrada dos bombeiros|pre-fire-exit=Saída dos bombeiros|pre-fire-hos' +
  'e-rack=Mangueira em suporte|pre-fire-hose-cabinet=Mangueira em abrigo|pre-sprinkler-isolationvalve=Válvula de ' +
  'sprinkler|pre-sprinkler-controlroom=Casa de controle de sprinkler|pre-shutoff-gas=Corte de gás|pre-shutoff-wat' +
  'er=Registro de água|pre-disabled=Acesso para cadeirante|pre-elevator=Elevador|pre-elevator-full=Elevador de em' +
  'ergência|pre-elevator-converted=Elevador adaptado|pre-firstaid=Primeiros socorros|pre-handset=Telefone de emer' +
  'gência|pre-hazardous=Produto perigoso|pre-horn=Sirene|pre-lockbox=Cofre de chaves|pre-radiation=Radiação|pre-n' +
  'fpa-blank=Painel de risco químico|pre-tank-gas=Cilindro de gás|pre-tank-propane=Tanque de gás|pre-water-source' +
  '=Fonte de água|pre-water-tank=Reservatório de água|pre-building-fdc=Registro de recalque|pre-building-piv=Válv' +
  'ula indicadora|pre-building-door-double=Porta dupla|pre-building-door-single=Porta|pre-building-door-overhead=' +
  'Porta basculante|pre-building-stairs1=Escada|pre-building-stairs2=Escada|pre-building-refuge=Área de refúgio|p' +
  're-building-roof-access=Acesso ao telhado|pre-building-separation=Separação de edificação|pre-text-cacf=Centra' +
  'l de comando do prédio|pre-text-faap=Painel repetidor de alarme|pre-text-facp=Central de alarme|pre-text-fap=P' +
  'ainel de alarme|pre-text-fdc=Registro de recalque|pre-text-fdkey=Chave dos bombeiros|pre-text-fsp=Painel de in' +
  'cêndio|pre-text-gen=Gerador|pre-text-rhss=Coifa de cozinha|pre-text-riser=Coluna de sprinkler|hut=Casa|lodging' +
  '=Hospedagem|leanto=Abrigo simples|shelter-empty=Abrigo|shelter-picnic=Abrigo com mesa|picnicbench=Mesa|camping' +
  '=Acampamento|campfire=Fogueira|flame=Fogo|bathrooms=Banheiro|photo=Foto|radiotower=Torre de rádio|firelookout=' +
  'Torre de observação|lighthouse=Farol|anchorage=Ancoradouro|lifepreserver=Boia salva-vidas|marsh=Banhado|waterf' +
  'alls=Cachoeira|peak=Ponto alto|drinking-water=Água potável|phone=Telefone|shower=Chuveiro|firstaidplus=Primeir' +
  'os socorros|binoc=Observação|fuel=Combustível|info=Informação|automobile=Carro|4wd=Veículo 4x4|parked-car=Carr' +
  'o estacionado|atv=Quadriciclo|snowmobiling=Moto de neve|snowmobiling-no=Proibido moto de neve|gate-side=Portei' +
  'ra|bicycling-uphill=Bicicleta (subida)|bicycling=Bicicleta|bicycling-downhill=Bicicleta (descida)|bicycling-no' +
  '=Proibido bicicleta|hiking-uphill=Caminhada (subida)|hiking=Caminhada|hiking-downhill=Caminhada (descida)|snow' +
  'shoeing=Caminhada na neve|iceskating=Patinação|skiing-xc=Esqui|skiing-downhill=Esqui|snowboarding=Snowboard|sl' +
  'edding=Trenó|chairlift=Teleférico|caving=Caverna|scrambling=Escalaminhada|climbing-2=Escalada|climbing-1=Escal' +
  'ada|rappelling=Rapel|hanggliding=Asa-delta|paragliding=Parapente|canoeing-1=Canoa|river-rafting=Bote|sailing=V' +
  'ela|windsurfing=Windsurfe|personal-watercraft=Moto aquática|snorkeling=Mergulho livre|swimming=Nado|surfing=Su' +
  'rfe|tidepool=Poça de maré|diving=Mergulho|beach=Praia|fishing=Pesca|shooting=Tiro|canoeing-2=Canoa|kayaking=Ca' +
  'iaque|boatlaunch=Rampa de embarcação|rockfall=Queda de pedras|slip=Risco de escorregar|cliff-edge=Borda de bar' +
  'ranco|danger=Perigo|aed=Desfibrilador|atm=Caixa eletrônico|busstop=Parada de ônibus|construction=Obra|dogs-off' +
  'leash=Animal solto|dogs-onleash=Animal com guia|dogs-no=Proibido cães|horses-riding=Cavalo|horses-no=Proibido ' +
  'cavalos|drone=Drone|drones-no=Proibido drone|electric-hookup=Energia elétrica|electric-charging=Recarga elétri' +
  'ca|foodservice=Alimentação|golf=Golfe|wheelchair=Acesso para cadeirante|low-vision-access=Acesso para baixa vi' +
  'são|maps=Mapa|rangerstation2=Posto de apoio|recycling=Reciclagem|rv-campground=Área de trailers|tramway=Telefé' +
  'rico|trashcan=Lixo|wifi=Internet sem fio|airport=Aeroporto|wilderness=Mata|flag-1=Bandeira|flag-2=Bandeira'
).split('|').forEach(function (x) { var i = x.indexOf('='); SIGNIFICADOS[x.slice(0, i)] = x.slice(i + 1); });
function marcador(p) {
  var s = String(p['marker-symbol'] || 'point').split('$'), b = s[0], h = String(p['marker-color'] || '').replace('#', '');
  if (!SIGNIFICADOS[b] && !COM_COR.test(b)) b = 'point';   // símbolo desconhecido ou texto livre: vira ponto
  var fixa = COR_FIXA.test(b), m = 2, menor = 1e9;
  if (/^[0-9a-f]{6}$/i.test(h)) PALETA.forEach(function (c, i) {
    var d = [0, 2, 4].reduce(function (t, k, j) { return t + Math.pow(parseInt(h.substr(k, 2), 16) - c[j], 2); }, 0);
    if (d < menor) { menor = d; m = i; }
  });
  return { cor: fixa || !h ? '' : '#' + h, icone: fixa ? b : b + (s[1] === 'placemark' && SIGNIFICADOS[b] && !/^flag/.test(b) ? '_p' : '') + '_' + m, significado: SIGNIFICADOS[b] || '' };
}
