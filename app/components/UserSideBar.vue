<template>
<!-- Left user Sidebar user-sidebar -->
<aside class="user-sidebar">
    <n-button text class="brand-logo" hidden lg:flex  @click="backIndex">
       <img src="../assets/img/bot.png" alt="AI·Joe" />
        AI·Joe
    </n-button>    

    <div class="sidebar-divider" hidden lg:flex></div> 
    <h4 text-center>{{ $t('usercenter') }}</h4>
    <div class="sidebar-divider"></div>
    
    <!-- 菜单栏 -->
    <ul class="nav-list">
        <li v-for="(item, key) in menus" :key="key"
            class="user-nav-item" 
            :class="{ 'active':isMenuItemActive(item) }"
            @click="navTo(item.path)"
        >
            <span>{{ item.name }}</span>
        </li>
    </ul>

    <div class="sidebar-divider"></div>

    <!-- 用户栏 -->
    <div class="user-option">
        <CenterInfo />
    </div>
    
</aside>
</template>

<script setup>
import { NButton, NDropdown, createDiscreteApi } from "naive-ui"
let { message } = createDiscreteApi(["message"])
let { dialog } = createDiscreteApi(["dialog"])

const token = useCookie('token')
const userObj = useCookie('user')

const backIndex = () => { navigateTo('/') }


//菜单
const menus = [{
    name: $t('basicinfo'),
    path:"/user/info"
},
{
    name: $t('recharge'),
    path:"/user/pay"
},
{
    name: $t('pricelist'),
    path:"/user/price"
},
{
    name: $t('imagelib'),
    path:"/user/images"
},
{
    name: $t('changepassword'),
    path:"/user/updatepw"
},
{
    name: $t('bill'),
    path:"/user/history"
}]


const navTo = path => navigateTo(path)
const route = useRoute()
// console.log(963, "side route:", route.path) ///task/1d4620cb-d255-485a-99ad-853a6c2a6f23/1
const isMenuItemActive = item => route.path == item.path 


</script>
