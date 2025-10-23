<template>
  <form @submit.prevent="submitPlayer" class="mb-4">
    <div class="row">
      <div class="col-md-4">
        <input v-model="player.name" placeholder="Player Name" class="form-control" required />
      </div>
      <div class="col-md-4">
        <input v-model="player.country" placeholder="Country" class="form-control" required />
      </div>
      <div class="col-md-4">
        <button type="submit" class="btn" :class="btnClass">Add Player</button>
      </div>
    </div>
  </form>
</template>
<script>
export default {
  data() {
    return {
      player: { id: Date.now(), name: '', country: '', image: 'https://via.placeholder.com/150' }
    }
  },
  computed: {
    btnClass() {
      return {
        'btn-success': this.player.name && this.player.country,
        'btn-secondary': !this.player.name || !this.player.country
      }
    }
  },
  methods: {
    submitPlayer() {
      if (!this.player.name || !this.player.country) return
      this.$emit('add-player', { ...this.player })
      this.player = { id: Date.now(), name: '', country: '', image: 'https://via.placeholder.com/150' }
    }
  }
}
</script>
