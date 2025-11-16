let arr = [{
    team: 'Chennai Super Kings',
    coach: 'Stephen Fleming',
    owner: 'Chennai Super Kings Cricket Limited',
    tropics: [2010, 2011, 2018, 2021, 2023],
    captain: 'MS Dhoni',
    venue: 'M. A. Chidambaram Stadium'

},


{
    team: 'Royal Challengers Bengaluru',
    coach: 'Andy Flower',
    owner: 'Royal Challengers Sports Private Ltd',
    tropics: [2025],
    captain: 'Rajat Patidar',
    venue: 'M. Chinnaswamy Stadium'

},


{
    team: 'Mumbai Indians',
    coach: 'Mahela Jayawardene',
    owner: 'Indiawin Sports Pvt. Ltd',
    tropics: [2013, 2015, 2017, 2019, 2020],
    captain: 'Hardik Pandya',
    venue: 'Wankhede Stadium'

},


{
    team: 'Kolkata Knight Riders',
    coach: 'Chandrakant Pandit',
    owner: 'Knight Riders Sports Private Limited',
    tropics: [2012, 2014, 2024],
    captain: 'Ajinkya Rahane',
    venue: 'Eden Gardens'

},



{
    team: 'Sunrisers Hyderabad',
    coach: 'Daniel Vettori',
    owner: 'Sun TV Network Limited',
    tropics: [2016],
    captain: 'Pat Cummins',
    venue: 'Rajiv Gandhi Intl. Cricket Stadium'

},



{
    team: 'Punjab Kings',
    coach: 'Ricky Ponting',
    owner: 'K.P.H. Dream Cricket Private Limited',
    tropics: ["No Tropics"],
    captain: 'Shreyas Iyer',
    venue: 'PCA New Stadium, Mullanpur'

},



{
    team: 'Gujarat Titans',
    coach: 'Ashish Nehra',
    owner: 'Irelia Sports India Private Limited',
    tropics: [2022],
    captain: 'Shubman Gill',
    venue: 'Narendra Modi Stadium'

},
];


let logo = document.querySelector('#logo')
let btn = document.querySelector('button');
let mbc = document.querySelector('main');
let h1 = document.querySelector('#team');
let year = document.querySelector('#year');

let captain = document.querySelector('#captain');
let owner = document.querySelector('#owner');
let venue = document.querySelector('#venue');
let coach = document.querySelector('#coach');

btn.addEventListener('click', function(){
    let r = arr[Math.floor(Math.random()*arr.length)];

    if(r.team === "Chennai Super Kings"){
        mbc.style.backgroundImage = "url(./Image/csk.png)";
        logo.src = "./Image/Dhoni2.jpg";
        h1.innerHTML = r.team;
        year.innerHTML = r.tropics;
        captain.innerHTML = r.captain;
        owner.innerHTML = r.owner;
        venue.innerHTML = r.venue;
        coach.innerHTML = r.coach;
    }

    else if(r.team === "Royal Challengers Bengaluru"){
        mbc.style.backgroundImage = "url(./Image/rcb.png)";
        logo.src = "./Image/virat.jpg";
        h1.innerHTML = r.team;
        h1.style.color = 'white';
        year.innerHTML = r.tropics;
        captain.innerHTML = r.captain;
        owner.innerHTML = r.owner;
        venue.innerHTML = r.venue;
        coach.innerHTML = r.coach;
    }

    else if (r.team === "Mumbai Indians"){
        mbc.style.backgroundImage = "url(./Image/mi.png)";
        logo.src = "./Image/hit.jpg";
        h1.innerHTML = r.team;
        h1.style.color = 'white';
        year.innerHTML = r.tropics;
        captain.innerHTML = r.captain;
        owner.innerHTML = r.owner;
        venue.innerHTML = r.venue;
        coach.innerHTML = r.coach;
    }

    else if (r.team === "Kolkata Knight Riders"){
        mbc.style.backgroundImage = "url(./Image/kkr.png)";
        logo.src = "./Image/kkrteam.jpg";
        h1.innerHTML = r.team;
        h1.style.color = 'white';
        year.innerHTML = r.tropics;
        captain.innerHTML = r.captain;
        owner.innerHTML = r.owner;
        venue.innerHTML = r.venue;
        coach.innerHTML = r.coach;
    }

        else if (r.team === "Sunrisers Hyderabad"){
        mbc.style.backgroundImage = "url(./Image/srh.png)";
        logo.src = "./Image/abhi.jpg";
        h1.innerHTML = r.team;
        h1.style.color = 'white';
        year.innerHTML = r.tropics;
        captain.innerHTML = r.captain;
        owner.innerHTML = r.owner;
        venue.innerHTML = r.venue;
        coach.innerHTML = r.coach;
    }

        else if (r.team === "Punjab Kings"){
        mbc.style.backgroundImage = "url(./Image/punjab.jpg)";
        logo.src = "./Image/iyer.jpeg";
        h1.innerHTML = r.team;
        h1.style.color = 'white';
        year.innerHTML = r.tropics;
        captain.innerHTML = r.captain;
        owner.innerHTML = r.owner;
        venue.innerHTML = r.venue;
        coach.innerHTML = r.coach;
    }


            else if (r.team === "Gujarat Titans"){
        mbc.style.backgroundImage = "url(./Image/gt.jpg)";
        logo.src = "./Image/gill2.webp";
        h1.innerHTML = r.team;
        h1.style.color = 'white';
        year.innerHTML = r.tropics;
        captain.innerHTML = r.captain;
        owner.innerHTML = r.owner;
        venue.innerHTML = r.venue;
        coach.innerHTML = r.coach;
    }

});
