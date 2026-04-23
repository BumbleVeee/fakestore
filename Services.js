export default class Services{
    constructor(){}

    getData(vegpont, callback){
        /* aszinkron hívás */
        /* call back függvény az eg y függvény az aszinkron hívásra
        Nem fut le azonnal, hanem csak akkor, amikor bekövetkezik a kedvező esemény */
        fetch(vegpont)
            .then(response => response.json())
            .then(data => {
                console.log(data);
                callback(data)
            })
            .catch(error=>console.log(error));
    }
}