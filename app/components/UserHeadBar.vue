<template>
    <div class="usernavbar" lg:hidden>
        <div flex items-center h-15>
            <n-button text class="!text-xl" @click="backIndex">
                <img src="../assets/img/bot.png" mr-2 h-8 alt="AI·Joe" />
                 AI·Joe
            </n-button>

            <!-- 手机端 -->
            <div class="ml-auto mr-2 bold" @click="activate('left')">
                <div class="i-mdi-dots-vertical" text-2xl/>
            </div> 

        </div>

        <!-- 手机弹出框-->
        <div
            id="drawer-target"
        >
        </div>
        <n-drawer
            v-model:show="active"
            :width="200"
            :height="300"
            :placement="placement"
            :trap-focus="false"
            :block-scroll="false"
            :mask-closable="true"
            to="#drawer-target"
        >  
            <n-drawer-content closable>
                <UserSideBar />
            </n-drawer-content>
        </n-drawer>
        <!-- /弹出框-->
    </div> 
</template>

<script setup>
import { NButton, NDrawer, NDrawerContent, createDiscreteApi } from "naive-ui"

const token = useCookie('token')
const userObj = useCookie('user')
const backIndex = () => { navigateTo('/') }

//菜单切换
const active = ref(false)
const placement = ref("left")
const activate = (place) => {
    active.value = true
    placement.value = place
}

const route = useRoute()

const navTo = path => navigateTo(path)
const isMenuItemActive = item => route.path == item.path 
const userCenter = () => navigateTo('/user/info')
const logout = () => {
    const { dialog } = createDiscreteApi(["dialog"])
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
</script>

<style>
.usernavbar {
   background-color: #e8ecee;
   padding: 0 0.5rem;
}

</style>
