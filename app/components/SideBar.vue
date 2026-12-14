<template>
<!-- Left Sidebar -->
<aside class="sidebar">
    <n-button text class="brand-logo" hidden lg:flex  @click="backIndex">
       <img src="../assets/img/bot.png" alt="AI·Joe" />
        AI·Joe
    </n-button>    

    <div class="sidebar-divider" hidden lg:flex></div> 
    
    <!-- 菜单栏 -->
    <ul class="nav-list">
        <li v-for="(item, key) in menus" :key="key"
            class="nav-item" 
            :class="{ 'active':isMenuItemActive(item) }"
            @click="navTo(item.path)"
        >
            <img :src="item.icon" alt="ai joe">
            <span>{{ item.name }}</span>
        </li>
    </ul>

    <div class="sidebar-divider"></div>

    <!-- 任务栏 -->
    <div class="task-title" v-if="tasks">
        <img h-8 src="~/assets/img/history.png" alt="任务历史">
         <span> {{ $t('taskHistory') }} </span> 
     </div>
    <ul class="task-list" v-if="tasks">
        <li v-for="task in tasks" :key="task.taskid" :id=task.taskid flex justify-between items-center>
            <span 
              class="task-item" 
              :class="{ 'active':isTaskItemActive(task) }" 
              @click="navTo('/'+task.type+'/'+task.taskid+'/2')"
            >  {{ task.title }} </span>
            <div class="del-item" title="删除" @click="deltask(task.taskid)"> <div  class="i-mdi-delete-outline" /> </div>
        </li>
        <div text-center mt-4><n-button  @click="more" v-if="moreFlag" secondary round type="tertiary">{{ $t('more') }}</n-button></div>
        
    </ul>

    <div class="sidebar-divider"></div>

    <!-- 用户栏 -->
    <div class="user-option">
        <UserInfo />
    </div>
    
</aside>
</template>

<script setup>
import { NButton, NDropdown, createDiscreteApi } from "naive-ui"
let { message } = createDiscreteApi(["message"])
let { dialog } = createDiscreteApi(["dialog"])
import assitantIcon from "~/assets/img/assitant.png"
import skillIcon from "~/assets/img/skill.png"
import imageIcon from "~/assets/img/image.png"


const token = useCookie('token')
const userObj = useCookie('user')

const tasks = ref([])
// let temp = []
let skip = 8  //一次8条
let skipNum = ref(0)
let moreFlag = ref(false)

const backIndex = () => { navigateTo('/') }

//菜单
const menus = [{
    name: $t('agent'), 
    icon: assitantIcon,
    path:"/"
},{
    name: $t('skills'),
    icon: skillIcon, 
    path:"/skills"
},{
    name: $t('image'),
    icon: imageIcon, 
    path:"/image"
}]

const navTo = path => navigateTo(path)
const route = useRoute()
// console.log(963, "side route:", route.path) ///task/1d4620cb-d255-485a-99ad-853a6c2a6f23/1
const isMenuItemActive = item => route.path == item.path 
const isTaskItemActive = item => route.path == '/task/'+item.taskid+'/2' 

const deltask = async (taskid) => {
    let body = {
        taskId: taskid
    }

    dialog.warning({
        content: "是否要删除记录？",
        positiveText: "确认",
        negativeText: "取消",
        onPositiveClick: async () => {
            // console.log(666)
            let { data,  error } = await postHttp('/taskapi/deltask', body, token.value)
            if(error.value) {
                message.error("删除失败！\n"+error.value, { duration: 3e3 })
                clickFlag.value = false
                return
            }
            document.getElementById(taskid).remove()
            message.success("删除成功！", { duration: 3e3 })
        }
    })
}


const more = async () => {
  moreFlag.value = false
  skipNum.value += skip

  let { data,  error } = await getHttp('/taskapi/gettasks/'+skipNum.value, token.value)
  if(error.value) {
    message.error("失败！\n"+error.value.data, { duration: 5e3 })
    return
  }
//   console.log(6687, data.value.tasks)

  for (let i in data.value.tasks) {
    tasks.value.push(data.value.tasks[i])
  }
  moreFlag.value = true

  if(data.value.tasks.length < skip){
    moreFlag.value = false
    message.success("没有更多了！", { duration: 3e3 })
  }
}

onMounted(async() => {
    // 如果已登录  无法使用 useFetch
    if(token.value){
        // let dataObj = {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json',
        //         'Authorization': 'Bearer ' + token.value
        // }}
        // const response = await fetch(baseURL+'/taskapi/gettasks/0', dataObj)
        const response = await fetchUrlGet (baseURL+'/taskapi/gettasks/0', token.value)
        if(!response.ok) {
            console.log(444, "没有任务数据！")
            return
        }
        
        let data = await response.json()
            if(data.tasks.length == 0){  //没有任务
            return
        }

        for (let i in data.tasks) {
            tasks.value.push(data.tasks[i])
        }

        if(data.tasks.length < skip){
            moreFlag.value = false
            return
        }
        moreFlag.value = true
    } 
})


</script>