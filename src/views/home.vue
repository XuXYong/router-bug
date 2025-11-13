<script setup>
    import { useRouter } from "vue-router";
    const router = useRouter();
    
    const goResult = () => {
      router.push('/result');
    }
    const goResult2 = () => {
      router.push('/result-option');
    }
    </script>
    
    <template>
      <button @click="goResult()"> goResult composition</button>
      <button @click="goResult2()"> goResult option</button>
    </template>
    
    <style scoped>
    .logo {
      height: 6em;
      padding: 1.5em;
      will-change: filter;
      transition: filter 300ms;
    }
    
    .logo:hover {
      filter: drop-shadow(0 0 2em #646cffaa);
    }
    
    .logo.vue:hover {
      filter: drop-shadow(0 0 2em #42b883aa);
    }
    </style>
    