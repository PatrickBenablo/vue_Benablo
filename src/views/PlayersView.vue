<template>
  <div class="container mt-4">
    <h2>🏸 My Badminton Players</h2>
    <PlayerForm @add-player="addPlayer" />
    <PlayerList
      :players="players"
      @delete-player="deletePlayer"
      @update-player="updatePlayer"
    />
  </div>
</template>

<script>
import PlayerForm from '../components/PlayerForm.vue'
import PlayerList from '../components/PlayerList.vue'

export default {
  components: { PlayerForm, PlayerList },
  data() {
    return { players: [] }
  },
  mounted() {
    this.loadPlayers()
  },
  methods: {
    loadPlayers() {
      this.players = JSON.parse(localStorage.getItem('badmintonPlayers') || '[]')
    },
    addPlayer(player) {
      this.players.push(player)
      localStorage.setItem('badmintonPlayers', JSON.stringify(this.players))
    },
    deletePlayer(id) {
      this.players = this.players.filter(p => p.id !== id)
      localStorage.setItem('badmintonPlayers', JSON.stringify(this.players))
    },
    updatePlayer(updated) {
      const idx = this.players.findIndex(p => p.id === updated.id)
      if (idx !== -1) {
        this.players[idx] = updated
        localStorage.setItem('badmintonPlayers', JSON.stringify(this.players))
      }
    }
  }
}
</script>
