const { createApp } = Vue

const app = createApp({
  data() {
    return {
      chuck: [
        {
          icon_url: "https://media.gettyimages.com/id/525603482/photo/chuck-norris-american-martial-artist-actor.jpg?s=594x594&w=gi&k=20&c=NFnvEV_nCQWrqSZPchqZEKkEljOehQk6vLfLCY5yzyg=",
          value: "Chuck Norris can skydive into outer space."
        },
        {
          icon_url: "https://superstarsbio.com/wp-content/uploads/2019/10/Chuck-Norris-height-768x768.jpg",
          value: "The chief export of Chuck Norris is pain."
        },
        {
          icon_url: "https://tse1.mm.bing.net/th/id/OIP.AOXXtxx3ePYUWK1dQwDwhAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
          value: "Chuck Norris doesn't read books. He stares them down until he gets the information he wants."
        },
        {
          icon_url: "https://wallpaperaccess.com/full/1118516.jpg",
          value: "Time waits for no man. Unless that man is Chuck Norris."
        },
        {
          icon_url: "https://www.pngall.com/wp-content/uploads/12/Chuck-Norris-American-Martial-Artist-PNG-Picture.png",
          value: "If you spell Chuck Norris in Scrabble, you win. Forever."
        }
      ]
    }
  }
})

app.component('chuck-card', {
  props: ['icon_url', 'value'],
  template: `
    <div class="card h-100">
      <img :src="icon_url" class="card-img-top" alt="Chuck Norris">
      <div class="card-body">
        <p class="card-text">{{ value }}</p>
      </div>
    </div>
  `
})

app.mount('#app')