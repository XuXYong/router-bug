<script>
export default {
    data() {
        return {
        }
    },
    methods: {
        goTo() {
            this.$router.push('/home');
        }
    },
    mounted() {

    }
}
</script>
    
<template>
    <div>
        <button @click="goTo()">OK</button>
    </div>
</template>
    
<style scoped>

</style>
    