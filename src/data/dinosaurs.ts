export enum DinosaurDiet {
  Carnivore = "🥩 Carnívoro",
  Herbivore = "🌿 Herbívoro",
  Omnivore = "🥚🥩🌿 Onívoro",
}

export enum PrehistoricGroup {
  Dinosaur = "🦖 Dinossauro",
  Pterosaur = "🦜 Pterossauro",
  MarineReptile = "🦎🌊 Réptil marinho",
  MarineMammal = "🐋 Mamífero marinho",
  Archosaur = "🦎 Arcossauro",
}

export interface Dinosaur {
  name: string;
  image: string;
  diet: DinosaurDiet;
  group: PrehistoricGroup;
  description: string;
}

export const dinosaurArtist = "Magnific";
export const dinosaurArtistUrl = "https://www.flaticon.com/authors/magnific";

export const dinosaurs: Dinosaur[] = [
  { name: "Alvarezsaurus", image: "alvarezsaurus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Pequeno terópode conhecido por seus membros dianteiros curtos e especializados." },
  { name: "Amargasaurus", image: "amargasaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Um saurópode de pescoço relativamente curto, com longas espinhas duplas." },
  { name: "Ampelosaurus", image: "ampelosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Saurópode de grande porte que viveu no fim do período Cretáceo." },
  { name: "Ankylosaurus", image: "ankylosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Dinossauro encouraçado, protegido por placas ósseas e uma clava na cauda." },
  { name: "Apatosaurus", image: "apatosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Saurópode gigante que caminhava sobre quatro patas e tinha uma cauda longa." },
  { name: "Azendohsaurus", image: "azendohsaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Archosaur, description: "Réptil do Triássico com dentes adaptados para uma alimentação baseada em plantas." },
  { name: "Bactrosaurus", image: "bactrosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Hadrossauro herbívoro que viveu na Ásia durante o Cretáceo." },
  { name: "Baryonyx", image: "baryonyx.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Terópode de focinho comprido, associado à captura de peixes." },
  { name: "Basilosaurus", image: "basilosaurus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.MarineMammal, description: "Apesar do nome, era uma antiga baleia predadora, não um dinossauro." },
  { name: "Beipiaosaurus", image: "beipiaosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Terizinossauro emplumado; seus parentes tinham dieta principalmente vegetal." },
  { name: "Brachiosaurus", image: "brachiosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Saurópode de pescoço alto, capaz de alcançar vegetação acima do solo." },
  { name: "Buitreraptor", image: "buitreraptor.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Pequeno terópode sul-americano, com focinho longo e dentes pequenos." },
  { name: "Camarasaurus", image: "camarasaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Saurópode robusto conhecido por suas vértebras com cavidades." },
  { name: "Caudipteryx", image: "caudipteryx.png", diet: DinosaurDiet.Omnivore, group: PrehistoricGroup.Dinosaur, description: "Dinossauro emplumado com penas evidentes na cauda e nos braços." },
  { name: "Coelophysis", image: "coelophysis.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Terópode ágil do Triássico, entre os primeiros dinossauros conhecidos." },
  { name: "Corythosaurus", image: "corythosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Hadrossauro reconhecível pela crista alta em forma de capacete." },
  { name: "Cryolophosaurus", image: "cryolophosaurus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Grande terópode antártico com uma crista distinta sobre a cabeça." },
  { name: "Dacentrurus", image: "dacentrurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Estegossauro europeu com placas e espinhos ao longo do corpo." },
  { name: "Dilophosaurus", image: "dilophosaurus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Terópode do Jurássico inicial, conhecido pelas duas cristas na cabeça." },
  { name: "Dracorex", image: "dracorex.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Pachycephalosaurídeo de crânio ornamentado, conhecido por fósseis juvenis." },
  { name: "Elasmosaurus", image: "elasmosaurus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.MarineReptile, description: "Plesiossauro de pescoço muito longo que caçava no mar." },
  { name: "Euskelosaurus", image: "euskelosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Dinossauro de pescoço longo que viveu no sul da África no Triássico." },
  { name: "Graciliceratops", image: "graciliceratops.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Pequeno ceratopsiano gracioso que viveu na Ásia durante o Cretáceo." },
  { name: "Herrerasaurus", image: "herrerasaurus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Um dos primeiros dinossauros predadores conhecidos, do Triássico sul-americano." },
  { name: "Ichthyosaurus", image: "ichthyosaurus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.MarineReptile, description: "Réptil marinho de corpo hidrodinâmico, adaptado à caça no oceano." },
  { name: "Iguanodon", image: "iguanodon.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Herbívoro robusto que podia caminhar sobre duas ou quatro patas." },
  { name: "Kentrosaurus", image: "kentrosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Estegossauro africano com placas e longos espinhos nas costas e na cauda." },
  { name: "Kronosaurus", image: "kronosaurus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.MarineReptile, description: "Pliosauro de cabeça grande e mandíbulas fortes, predador dos mares cretáceos." },
  { name: "Lambeosaurus", image: "lambeosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Hadrossauro herbívoro com uma crista oca e elaborada." },
  { name: "Lycorhinus", image: "lycorhinus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Pequeno dinossauro herbívoro do Jurássico inicial da África." },
  { name: "Nodosaurus", image: "nodosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Dinossauro encouraçado, protegido por placas ósseas e espinhos." },
  { name: "Pachycephalosaurus", image: "pachycephalosaurus.png", diet: DinosaurDiet.Omnivore, group: PrehistoricGroup.Dinosaur, description: "Dinossauro de crânio espesso e arredondado; sua dieta pode ter incluído plantas e pequenos animais." },
  { name: "Plateosaurus", image: "plateosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Um dos grandes herbívoros do Triássico, com pescoço e cauda compridos." },
  { name: "Protoceratops", image: "protoceratops.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Ceratopsiano sem chifres grandes, comum nos ambientes desérticos da Ásia." },
  { name: "Pterodactyl", image: "pterodactyl.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Pterosaur, description: "Pterossauro voador que se alimentava de pequenos animais marinhos." },
  { name: "Rhamphorhynchus", image: "rhamphorhynchus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Pterosaur, description: "Pterossauro de cauda longa, provavelmente caçava peixes sobre a água." },
  { name: "Saltopus", image: "saltopus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Archosaur, description: "Pequeno arcossauro ágil do Triássico, próximo da origem dos dinossauros." },
  { name: "Sauropelta", image: "sauropelta.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Anquilossauro encouraçado com espinhos que protegiam os ombros." },
  { name: "Scelidosaurus", image: "scelidosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Dinossauro quadrúpede do Jurássico inicial, coberto por pequenas placas ósseas." },
  { name: "Scutellosaurus", image: "scutellosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Pequeno dinossauro leve com fileiras de placas ósseas pelo dorso." },
  { name: "Spinosaurus", image: "spinosaurus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Grande terópode de hábitos associados a ambientes aquáticos e à pesca." },
  { name: "Stegosaurus", image: "stegosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Famoso pelas placas no dorso e pelos espinhos na ponta da cauda." },
  { name: "Styracosaurus", image: "styracosaurus.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Ceratopsiano com grande gola óssea adornada por longos espinhos." },
  { name: "Syntarsus", image: "syntarsus.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Pequeno terópode veloz do Jurássico inicial, também conhecido como Megapnosaurus." },
  { name: "Triceratops", image: "triceratops.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Ceratopsiano de três chifres e grande gola óssea, do fim do Cretáceo." },
  { name: "Tyrannosaurus rex", image: "tyrannosaurus-rex.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Um dos maiores predadores terrestres, com mandíbulas e dentes poderosos." },
  { name: "Velociraptor", image: "velociraptor.png", diet: DinosaurDiet.Carnivore, group: PrehistoricGroup.Dinosaur, description: "Pequeno terópode emplumado com uma garra curva em cada pé." },
  { name: "Yinlong", image: "yinlong.png", diet: DinosaurDiet.Herbivore, group: PrehistoricGroup.Dinosaur, description: "Pequeno ceratopsiano primitivo do Jurássico da Ásia." },
];
