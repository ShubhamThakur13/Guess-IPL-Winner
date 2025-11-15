let arr = [{
    team: 'CSK',
    primary: 'yellow',
    secondary: 'orange',
    tropics: 5,
    captain: 'MSD'

},


{
    team: 'RCB',
    primary: 'Red',
    secondary: 'Black',
    tropics: 1,
    captain: 'Virat Kohli'

},


{
    team: 'KKR',
    primary: 'purple',
    secondary: 'gold',
    tropics: 3,
    captain: 'Rahane'

},


{
    team: 'MI',
    primary: 'Blue',
    secondary: 'Gold',
    tropics: 5,
    captain: 'Rohit Sharma'

},



{
    team: 'SRH',
    primary: 'orange',
    secondary: 'black',
    tropics: 2,
    captain: 'Pat Cummings'

},



{
    team: 'PBSK',
    primary: 'crimson',
    secondary: 'grey',
    tropics: 0,
    captain: 'Iyer'

},



{
    team: 'GT',
    primary: 'Royalblue',
    secondary: 'gold',
    tropics: 1,
    captain: 'Shubham'

},
];

let h1 = document.querySelector('h1')
let box = document.querySelector('#box');
let button = document.querySelector('button');
let main = document.querySelector('main')

button.addEventListener('click',function(){
    let r = arr[Math.floor(Math.random()*arr.length)];
    h1.innerHTML = r.team;
    main.style.backgroundColor = r.secondary;
    box.style.backgroundColor = r.primary;
})