const allPhotosEl = document.querySelector(".all-photos")
const morePhotosEl = document.querySelector(".more-photos")

let page = 0

async function getPhotos () {
    const res = await fetch(`https://pixabay.com/api/?key=38856318-f5f33f554c3f8142940e8ba83&q=sunflower&image_type=photo&per_page=4&page=${page}`)
    const data = await res.json()
    // console.log(data.hits);
    return data.hits
}


 async function render () {

    console.log(await getPhotos());

    const photos = await getPhotos()

    

    const item =  photos.map((item) => {
        return `<img src="${item.largeImageURL}" alt="${item.name}">`

    }).join("")

    allPhotosEl.insertAdjacentHTML("beforeend", item)


}

morePhotosEl.addEventListener("click", (e) => {
    page += 1
    render()
})