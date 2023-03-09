<template>
  <div>
    <h1>Home</h1>
  </div>
</template>

<script>
export default {
  layout: 'default',
  mounted () {
    this.$router.push('/dashboard')
  }
}
</script>
