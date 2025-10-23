<template>
  <div class="col-md-3 mb-3">
    <div class="card h-100 text-center">
      <img :src="player.image" class="card-img-top" :alt="player.name" />
      <div class="card-body">
        <h5>{{ player.name }}</h5>
        <p>{{ player.country }}</p>
        <button class="btn btn-success" @click="$emit('add-player', player)">Add to My List</button>
      </div>
    </div>
  </div>
</template>

<script>
export default { props: ['player'] }
</script>

