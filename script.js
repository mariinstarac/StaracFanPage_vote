
const candidatesData = [
  {id:'c01', name:'Candidat 1', image:'https://via.placeholder.com/240?text=1', eliminated:false},
  {id:'c02', name:'Candidat 2', image:'https://via.placeholder.com/240?text=2', eliminated:false},
  {id:'c03', name:'Candidat 3', image:'https://via.placeholder.com/240?text=3', eliminated:false},
  {id:'c04', name:'Candidat 4', image:'https://via.placeholder.com/240?text=4', eliminated:false},
  {id:'c05', name:'Candidat 5', image:'https://via.placeholder.com/240?text=5', eliminated:false},
  {id:'c06', name:'Candidat 6', image:'https://via.placeholder.com/240?text=6', eliminated:false},
  {id:'c07', name:'Candidat 7', image:'https://via.placeholder.com/240?text=7', eliminated:false},
  {id:'c08', name:'Candidat 8', image:'https://via.placeholder.com/240?text=8', eliminated:false},
  {id:'c09', name:'Candidat 9', image:'https://via.placeholder.com/240?text=9', eliminated:false},
  {id:'c10', name:'Candidat 10', image:'https://via.placeholder.com/240?text=10', eliminated:false},
  {id:'c11', name:'Candidat 11', image:'https://via.placeholder.com/240?text=11', eliminated:false},
  {id:'c12', name:'Candidat 12', image:'https://via.placeholder.com/240?text=12', eliminated:false},
  {id:'c13', name:'Candidat 13', image:'https://via.placeholder.com/240?text=13', eliminated:false},
  {id:'c14', name:'Candidat 14', image:'https://via.placeholder.com/240?text=14', eliminated:false},
  {id:'c15', name:'Candidat 15', image:'https://via.placeholder.com/240?text=15', eliminated:false},
  {id:'c16', name:'Candidat 16', image:'https://via.placeholder.com/240?text=16', eliminated:false},
  {id:'c17', name:'Candidat 17', image:'https://via.placeholder.com/240?text=17', eliminated:false}
];

const cardsGrid = document.getElementById('cardsGrid');
candidatesData.forEach(c=>{
  const card = document.createElement('div');
  card.className='card';
  if(c.eliminated) card.classList.add('eliminated');
  card.innerHTML=`
    <img src="${c.image}" alt="${c.name}">
    <div class="name">${c.name}</div>
    ${c.eliminated ? '<div class="badge-elim">Éliminé·e</div>':''}
    <button>Voter</button>
  `;
  cardsGrid.appendChild(card);
});
