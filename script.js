let hours=0;
let minutes=0;
let seconds=0;
let interval;

function updates(){
    seconds++;
    if(seconds===60){
         seconds=0;
         minutes++;
    }
    if(minutes===60){
        minutes=0;
        hours++;
    }
    document.getElementById("Stopwatch").innerText=
(hours<10?0:"")+hours+':'+(minutes<10?0:'')+minutes+':'+(seconds<10?0:'')+seconds;

}

function start(){
    interval =setInterval(updates,1000)
}
function Stop(){
    clearInterval(interval);
}
function reset(){
    clearInterval(interval);
    hours=0;
    minutes=0;
    seconds=0;
    document.getElementById("Stopwatch").innerText='00:00:00';
}