<template>
<div>
    <div class="userdiv">
        <nuxt-link to="/register" v-if="!userObj" mr-2>
            <n-button type="success"> {{ $t('register') }}</n-button>
        </nuxt-link>
        <nuxt-link to="/login" v-if="!userObj">
            <n-button type="success"> {{ $t('login') }}</n-button>
        </nuxt-link>

         <!-- 底部用户信息 -->
        <div class="sideuser-profile" v-else>
            <div class="sideuser-info-group">
                <div class="sideavatar">👨‍🌾</div>
                <div class="sideuser-details">
                <span class="sideuser-name">{{userObj.username}}</span>
                <span class="sideuser-handle">{{ $t('credits') }}: {{ Balance }}</span>
                </div>
            </div>
        </div>

        <div class="sideuser-center" v-if="userObj">
            <nuxt-link to="/user/info" class="sideuser-item">
                <n-button secondary round type="tertiary"> {{ $t('usercenter') }}</n-button>
            </nuxt-link>
            <n-button secondary round type="tertiary" @click="logout"> {{ $t('logout') }}</n-button>
        </div>

    </div>

    <div class="sidebar-divider"></div>
    
    <!-- 社交媒体 -->
    <div class="flex justify-center items-center h-4 pt-4" >
        <a target="_blank" href="https://github.com/ilarkdao" text-gray-700>
            <div class="i-mdi-github" text-2xl mr-3 />
        </a>
        <!-- <div class="i-mdi-wechat" text-2xl mr-3 /> -->

        <a target="_blank" href="https://x.com/ilark_dao" class="text-gray-700 p-b-3">
            <img src="~/assets/img/x.png" mr-3 h-4  alt="AIJoe" /> 
        </a>

        <!-- <a target="_blank" href="https://www.douyin.com/user/MS4wLjABAAAAo4NuHKEIjKXGe52mKF6MYWjLAFCQ5amLjyp2lsXs4rAeOb8wq_PeAq0duYVh43Ya" text-gray-700>
            <img :src="tiktok" h-6 align-middle mr-3 alt="ai joe tiktok" > 
        </a>  -->
        <nuxt-link to="/question"  text-gray-700>
            <div class="i-mdi-progress-question" text-2xl mr-3 />
        </nuxt-link>

        <n-dropdown  :options="i18nOptions" @select="handleSelect18n">
            <img :src="i18np" mr-3 h-5 alt="i18n">
        </n-dropdown>
    </div>

</div>
</template>

<script setup>
import {NButton, NDropdown, createDiscreteApi } from "naive-ui"
const { dialog } = createDiscreteApi(["dialog"])
import user from "~/assets/img/user.svg"
// import tiktok from "~/assets/img/tiktok.svg" 
import i18np from "~/assets/img/i18n.png"
// import metamaskLog from '/metamask.svg'

const token = useCookie('token')
const userObj = useCookie('user')
// const balance = useCookie('balance', {maxAge: 60 * 60 * 6})  //6小时 
 
const { locales, setLocale } = useI18n()

if(token.value){
    // let { data, error } = await getHttp('/getBalance', token.value) //有缓存，不会实时更新
    // balance.value = data.value?.balance
    // Balance.value = data.value?.balance
    // console.log(563, "token", token.value, balance.value)

    const response = await fetchUrlGet(baseURL+'/getBalance', token.value)
    if(response.ok){
        let res = await response.json()
        Balance.value = res.balance
    }
}

let i18nOptions = [
{
    label: "中文",
    key: "zh",
},
{
    label: "English",
    key: "en",
}]

const logout = () => {
    dialog.warning({
        content: $t('confirmLogout'),
        positiveText: $t('logout'),
        negativeText: $t('cancel'),
        onPositiveClick: async () => {
            console.log(444)
            userObj.value = null  
            token.value = null
            //刷新页面
            // let router = useRouter()
            // router.go(0)
            navigateTo("/login")
        },
    })   
}

const handleSelect18n = async (k)=>{
    console.log(226, k)
    switch (k) {
        case "zh":
            await setLocale("zh")
            break;
        case "en":
            await setLocale("en")
            break;
    }
   //刷新页面
    window.location.reload()  
}

</script>

