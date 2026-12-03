const API_PREFIX = "http://192.168.3.20:3000/api/flowers";

async function GetFlowers() {
    const response = await fetch(API_PREFIX)
    return response.json()
}

async function PostFlowers({name, color, image, isAngiosperm}) {
    const response = await fetch(API_PREFIX, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ name, color, image, isAngiosperm })
    });
    return response.json();
}

async function DeleteFlowers(id){
    const response = await fetch(API_PREFIX + "/" + id, {
        method: "DELETE",
        headers: {"Content-Type": "application/json"}
    });
    return response.json();
}

export { GetFlowers, PostFlowers, DeleteFlowers };