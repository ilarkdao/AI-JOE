<template>
<div>
   <div text-center>
     <h3> 价格表 </h3>
   </div>
   <div class="card">
    <n-table :bordered="false" :single-line="false">
        <tbody>
          <tr>
            <td>积分价格</td>
            <td>￥1 = 400积分</td>
          </tr>
          <!-- <tr> 
            <td> </td>
            <td>1 AIJoe(Base) = 实时价格</td>
          </tr> -->
          <tr>
            <td> </td>
            <td>1 USDT = 2664积分</td>
          </tr>
        </tbody>
      </n-table>
   </div>
   <div class="card">
      <n-table :bordered="false" :single-line="false">
        <thead>
          <tr>
            <th>智能体</th>
            <th>价格 /token</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>智能助手</td>
            <td>0.0003积分/input ｜  0.0015积分/output</td>
          </tr>
        </tbody>
        <tbody>
          <tr>
            <td>深度研究</td>
            <td>0.0059积分/input ｜  0.0295积分/output</td>
          </tr>
        </tbody>
        <tbody>
          <tr>
            <td>技能书</td>
            <td>0.0003积分/input ｜  0.0015积分/output</td>
          </tr>
        </tbody>
      </n-table>
   </div>
   <div class="card">
      <n-table :bordered="false" :single-line="false">
        <thead>
          <tr>
            <th>图像模型</th>
            <th>价格</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>通义千问模型</td>
            <td>120积分/每张</td>
          </tr>
        </tbody>
        <tbody>
          <tr>
            <td>Stable Diffusion XL 1.0</td>
            <td>70积分/每张</td>
          </tr>
        </tbody>
      </n-table>
   </div>
</div>
</template>

<script setup>
import { NTable } from "naive-ui"

definePageMeta({
  middleware:["auth"]
})
// const token = useCookie('token')
// const user = useCookie('user')
// const balance = useCookie('balance')
</script>
