
import React from 'react';
import { Book, Lightbulb, Heart, UserCheck, Share2, Library } from 'lucide-react';
import { BibleBook } from './types';

export const METHOD_SECTIONS = [
  { id: 'I', title: 'Vamos Ler?', icon: <Book className="w-6 h-6" /> },
  { id: 'II', title: 'Vamos Entender?', icon: <Library className="w-6 h-6" /> },
  { id: 'III', title: 'Vamos Orar?', icon: <Heart className="w-6 h-6" /> },
  { id: 'IV', title: 'Vamos Viver?', icon: <UserCheck className="w-6 h-6" /> },
  { id: 'V', title: 'Vamos Compartilhar?', icon: <Share2 className="w-6 h-6" /> },
  { id: 'VI', title: 'Vamos Aprofundar?', icon: <Lightbulb className="w-6 h-6" /> },
];

export const OT_BOOKS: BibleBook[] = [
  // Pentateuco
  { id: 'gn', name: 'Gênesis', category: 'Pentateuco', testament: 'AT' },
  { id: 'ex', name: 'Êxodo', category: 'Pentateuco', testament: 'AT' },
  { id: 'lv', name: 'Levítico', category: 'Pentateuco', testament: 'AT' },
  { id: 'nm', name: 'Números', category: 'Pentateuco', testament: 'AT' },
  { id: 'dt', name: 'Deuteronômio', category: 'Pentateuco', testament: 'AT' },
  // Históricos
  { id: 'js', name: 'Josué', category: 'Históricos', testament: 'AT' },
  { id: 'jz', name: 'Juízes', category: 'Históricos', testament: 'AT' },
  { id: 'rt', name: 'Rute', category: 'Históricos', testament: 'AT' },
  { id: '1sm', name: '1 Samuel', category: 'Históricos', testament: 'AT' },
  { id: '2sm', name: '2 Samuel', category: 'Históricos', testament: 'AT' },
  { id: '1rs', name: '1 Reis', category: 'Históricos', testament: 'AT' },
  { id: '2rs', name: '2 Reis', category: 'Históricos', testament: 'AT' },
  { id: '1cr', name: '1 Crônicas', category: 'Históricos', testament: 'AT' },
  { id: '2cr', name: '2 Crônicas', category: 'Históricos', testament: 'AT' },
  { id: 'ed', name: 'Esdras', category: 'Históricos', testament: 'AT' },
  { id: 'ne', name: 'Neemias', category: 'Históricos', testament: 'AT' },
  { id: 'et', name: 'Ester', category: 'Históricos', testament: 'AT' },
  // Poéticos
  { id: 'jo', name: 'Jó', category: 'Poéticos', testament: 'AT' },
  { id: 'sl', name: 'Salmos', category: 'Poéticos', testament: 'AT' },
  { id: 'pv', name: 'Provérbios', category: 'Poéticos', testament: 'AT' },
  { id: 'ec', name: 'Eclesiastes', category: 'Poéticos', testament: 'AT' },
  { id: 'ct', name: 'Cantares', category: 'Poéticos', testament: 'AT' },
  // Profetas Maiores
  { id: 'is', name: 'Isaías', category: 'Profetas Maiores', testament: 'AT' },
  { id: 'jr', name: 'Jeremias', category: 'Profetas Maiores', testament: 'AT' },
  { id: 'lm', name: 'Lamentações', category: 'Profetas Maiores', testament: 'AT' },
  { id: 'ez', name: 'Ezequiel', category: 'Profetas Maiores', testament: 'AT' },
  { id: 'dn', name: 'Daniel', category: 'Profetas Maiores', testament: 'AT' },
  // Profetas Menores
  { id: 'os', name: 'Oséias', category: 'Profetas Menores', testament: 'AT' },
  { id: 'jl', name: 'Joel', category: 'Profetas Menores', testament: 'AT' },
  { id: 'am', name: 'Amós', category: 'Profetas Menores', testament: 'AT' },
  { id: 'ob', name: 'Obadias', category: 'Profetas Menores', testament: 'AT' },
  { id: 'jn', name: 'Jonas', category: 'Profetas Menores', testament: 'AT' },
  { id: 'mq', name: 'Miquéias', category: 'Profetas Menores', testament: 'AT' },
  { id: 'na', name: 'Naum', category: 'Profetas Menores', testament: 'AT' },
  { id: 'hc', name: 'Habacuque', category: 'Profetas Menores', testament: 'AT' },
  { id: 'sf', name: 'Sofonias', category: 'Profetas Menores', testament: 'AT' },
  { id: 'ag', name: 'Ageu', category: 'Profetas Menores', testament: 'AT' },
  { id: 'zc', name: 'Zacarias', category: 'Profetas Menores', testament: 'AT' },
  { id: 'ml', name: 'Malaquias', category: 'Profetas Menores', testament: 'AT' },
];

export const NT_BOOKS: BibleBook[] = [
  // Evangelhos
  { id: 'mt', name: 'Mateus', category: 'Evangelhos', testament: 'NT' },
  { id: 'mc', name: 'Marcos', category: 'Evangelhos', testament: 'NT' },
  { id: 'lc', name: 'Lucas', category: 'Evangelhos', testament: 'NT' },
  { id: 'joao', name: 'João', category: 'Evangelhos', testament: 'NT' },
  // Histórico
  { id: 'at', name: 'Atos', category: 'Histórico', testament: 'NT' },
  // Paulinas
  { id: 'rm', name: 'Romanos', category: 'Paulinas', testament: 'NT' },
  { id: '1co', name: '1 Coríntios', category: 'Paulinas', testament: 'NT' },
  { id: '2co', name: '2 Coríntios', category: 'Paulinas', testament: 'NT' },
  { id: 'gl', name: 'Gálatas', category: 'Paulinas', testament: 'NT' },
  { id: 'ef', name: 'Efésios', category: 'Paulinas', testament: 'NT' },
  { id: 'fp', name: 'Filipenses', category: 'Paulinas', testament: 'NT' },
  { id: 'cl', name: 'Colossenses', category: 'Paulinas', testament: 'NT' },
  { id: '1ts', name: '1 Tessalonicenses', category: 'Paulinas', testament: 'NT' },
  { id: '2ts', name: '2 Tessalonicenses', category: 'Paulinas', testament: 'NT' },
  { id: '1tm', name: '1 Timóteo', category: 'Paulinas', testament: 'NT' },
  { id: '2tm', name: '2 Timóteo', category: 'Paulinas', testament: 'NT' },
  { id: 'tt', name: 'Tito', category: 'Paulinas', testament: 'NT' },
  { id: 'fm', name: 'Filemom', category: 'Paulinas', testament: 'NT' },
  // Gerais
  { id: 'hb', name: 'Hebreus', category: 'Gerais', testament: 'NT' },
  { id: 'tg', name: 'Tiago', category: 'Gerais', testament: 'NT' },
  { id: '1pe', name: '1 Pedro', category: 'Gerais', testament: 'NT' },
  { id: '2pe', name: '2 Pedro', category: 'Gerais', testament: 'NT' },
  { id: '1jo', name: '1 João', category: 'Gerais', testament: 'NT' },
  { id: '2jo', name: '2 João', category: 'Gerais', testament: 'NT' },
  { id: '3jo', name: '3 João', category: 'Gerais', testament: 'NT' },
  { id: 'jd', name: 'Judas', category: 'Gerais', testament: 'NT' },
  // Profético
  { id: 'ap', name: 'Apocalipse', category: 'Profético', testament: 'NT' },
];

export const JOAO_1_CONTENT = {
  title: "DIA 01 – Jesus é o fundamento eterno da sua fé?",
  verse: "João 1:1-5",
  sections: [
    {
      id: "I",
      title: "Vamos Ler?",
      content: "Leia João 1:1-18 pausadamente. Foque no versículo 1: 'No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.' Perceba a eternidade e a divindade do Logos."
    },
    {
      id: "II",
      title: "Vamos Entender?",
      content: "João apresenta Jesus não por Sua linhagem terrena, mas por Sua origem eterna. O 'Logos' (Verbo) era o conceito grego para a razão do universo, mas aqui João o personifica em Cristo. Ele é o Criador, não criatura. Ele é a Luz que dissipa as trevas."
    },
    {
      id: "III",
      title: "Vamos Orar?",
      content: "Senhor, obrigado porque Tu não és um Deus distante. Tu Te fizeste carne e habitaste entre nós. Reconheço Tua soberania sobre minha vida hoje e sempre."
    },
    {
      id: "IV",
      title: "Vamos Viver?",
      content: "Se Jesus é o Verbo Criador, Ele tem autoridade para recriar as áreas da sua vida que hoje estão em trevas. Submeta hoje uma preocupação específica ao domínio do Verbo Eterno."
    },
    {
      id: "V",
      title: "Vamos Compartilhar?",
      content: "Envie uma mensagem para alguém que está passando por um momento de 'escuridão' lembrando que a Luz do Mundo já brilhou e as trevas não prevaleceram."
    },
    {
      id: "VI",
      title: "Vamos Aprofundar?",
      content: "Estude o conceito de 'Kenosis' em Filipenses 2:5-11 para entender o esvaziamento de Cristo ao se tornar homem sem deixar de ser Deus."
    }
  ]
};
