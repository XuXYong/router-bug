<script setup>
    import { useRouter } from "vue-router";
    const router = useRouter();
    
    const goTo = () => {
        router.push('/home');
    }
    </script>
      
    <template>
        <div>
            <button @click="goTo()">OK</button>
        </div>
    </template>
      
    <style scoped>
    
    </style>
      