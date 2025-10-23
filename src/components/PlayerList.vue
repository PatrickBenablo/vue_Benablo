<template>
  <div class="row">
    <div v-for="p in players" :key="p.id" class="col-md-4 mb-3">
      <div class="card border-info">
        <img :src="p.image" class="card-img-top" />
        <div class="card-body">
          <h5>{{ p.name }}</h5>
          <p>{{ p.country }}</p>
          <button class="btn btn-warning me-2" @click="editPlayer(p)">Edit</button>
          <button class="btn btn-danger" @click="$emit('delete-player', p.id)">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['players'],
  methods: {
    editPlayer(p) {
      const updated = { ...p, name: prompt('Update name:', p.name) || p.name }
      this.$emit('update-player', updated)
    }
  }
}
</script>
