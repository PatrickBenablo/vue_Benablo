<template>
  <div class="container mt-4">
    <h2>🏸 Badminton Players</h2>
    <button class="btn btn-primary mb-3" @click="fetchPlayers">Fetch Players</button>

    <div class="row">
      <PlayerCard
        v-for="p in players"
        :key="p.id"
        :player="p"
        @add-player="addPlayerToLocal"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import PlayerCard from '../components/PlayerCard.vue'

const players = ref([])

async function fetchPlayers() {
  const res = await fetch('https://mocki.io/v1/23ccdd8b-badminton-players')
  const data = await res.json()
  players.value = data.players
}

function addPlayerToLocal(player) {
  const stored = JSON.parse(localStorage.getItem('badmintonPlayers') || '[]')
  stored.push(player)
  localStorage.setItem('badmintonPlayers', JSON.stringify(stored))
  alert(`${player.name} added to your list!`)
}
</script>
