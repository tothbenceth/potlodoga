<script setup>
import {GetFlowers, PostFlowers, DeleteFlowers} from './Flowers.js'
</script>

<script>
    export default {
        name: 'FlowerManager',
        data() {
            return {
                flowers: [],

                newFlower: {
                    name: "",
                    color: "",
                    image: "",
                    isAngiosperm: false
                },
            }
        },
        mounted(){
            this.LoadFlowers();
        },
        methods:{
            async LoadFlowers(){
                this.flowers = await GetFlowers();
            },
            async CreateFlowers(){
                if(!this.newFlower.name ){
                    alert("Add meg a nevét");
                    return;
                }
                if(!this.newFlower.color ){
                    alert("Add meg a színét");
                    return;
                }
                if(this.newFlower.isAngiosperm === undefined){
                    alert("Add meg, hogy nyitva termő-e");
                    return;
                }
                await PostFlowers(this.newFlower);
                await this.LoadFlowers();
            },
            async Delete(id){
                await DeleteFlowers(id);
                await this.LoadFlowers();
            }
        },
        computed:{
            CalculateAngiospermCount(){
                let CountAngio = 0;
                for(let i = 0; i < this.flowers.length; i++){
                    if(this.flowers[i].isAngiosperm){
                        CountAngio++;
                    }
                }
                return CountAngio;
            },
            AllFlowersCount(){
                return this.flowers.length;
            }
        }
    }

</script>

<template>
    <h2>Nyitva termők: {{ CalculateAngiospermCount }}</h2>
    <h2>Össze virág: {{ AllFlowersCount }}</h2>
    <table class="">
        <thead>
            <tr>
                <th>Name</th>
                <th>Color</th>
                <th>Image</th>
                <th>Is Angiosperm</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="flower in flowers" :key="flower.id">
                <td>{{ flower.name }}</td>
                <td>{{ flower.color }}</td>
                <td><img :src="flower.image" :alt="flower.name"></td>
                <td>{{ flower.isAngiosperm}}</td>
                <td><button @click="Delete(flower.id)">Delete</button></td>
            </tr>
        </tbody>
    </table>

    <form @submit.prevent="CreateFlowers">
        <h2>Add New Flower</h2>
       <label for="name">Name:</label>
       <input type="text" name="name" v-model="newFlower.name" required> 

        <label for="color">Color:</label>
        <input type="text" name="color" v-model="newFlower.color" required> 

        <label for="image">Image:</label>
        <input type="text" name="image" v-model="newFlower.image" required> 

        <label for="isAngiosperm">Is Angiosperm:</label>
        <input type="checkbox" name="isAngiosperm" v-model="newFlower.isAngiosperm" required> 

        <button type="submit">Add Flower</button>
    </form>
</template>