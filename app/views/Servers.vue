
<template>
    <div class="container">
        <div class="servers">
            <a 
            v-for="server in servers" 
            :href="server.href" 
            class="server-item" 
            :class="server.country">
            <h4>{{ `${server.country} #${server.number}`}}</h4>
            <p>
                <img :src="getFlagUrl(server.flag)" alt="" />
                <span>
                    {{ server.online }}
                    <div v-html="profileblack"></div>
                </span>
            </p>
            </a>
        </div>
    </div>
</template>

<script setup lang="ts">

import profileblack from '~/assets/icons/profile-black.svg?raw'

interface Server {
    country: string;
    href: string;
    number: number;
    flag: string;
    online: number;
}

const flagModules = import.meta.glob('~/assets/flags/*.svg', {
  eager: true,
  query: '?url',
  import: 'default'
})

const getFlagUrl = (flagName: string) => {
  return flagModules[`/assets/flags/${flagName}.svg`] || ''
}

interface Response {
    servers: Server[]
}

const { data } = await useFetch<Response>('/api/servers')

const servers = computed(() => data.value?.servers ?? [])

</script>

<style scoped lang="css">

.servers {
    padding: 24px;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 8px;
    flex-wrap: wrap;
    max-width: 1624px;
    margin: -70px auto 0;
}

.server-item {
    position: relative;
    width: 168px;
    padding: 16px;
    height: 78px;
    display: flex;
    flex-direction: column;
    border-radius: 12px;
    background: var(--White);
    overflow: hidden;
    transition: .2s;
    cursor: pointer;
    text-decoration: none;
}

.server-item h4 {
    color: var(--Dark);
    font-size: 16px;
    margin-bottom: 4px;
    position: relative;
    z-index: 1;
    font-weight: 800;
    line-height: 100%;
    text-transform: uppercase;
}

.server-item p {
    display: flex;
    align-items: center;
    justify-content: space-between;
    align-self: stretch;
    position: relative;
    z-index: 1;
}

.server-item p span {
    color: var(--Dark);
    display: flex;
    align-items: flex-end;
    font-size: 20px;
    line-height: 100%;
    font-weight: 900;
    font-style: normal;
    justify-content: flex-end;
    align-content: flex-end;
    gap: 4px;
}

.server-item::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 6px;
    left: 0;
    bottom: 0;
    display: block;
    transition: .2s;
}

.server-item.usa::after {
    background: linear-gradient(0deg,rgba(241,241,241,.4) 0,rgba(241,241,241,.4) 100%),linear-gradient(90deg,#ef0c6b 0,#5546ff 100%)
}

.server-item.germany::after {
    background: linear-gradient(0deg,rgba(241,241,241,.4) 0,rgba(241,241,241,.4) 100%),linear-gradient(90deg,#ffda44 0,#d80027 100%)
}

.server-item:hover:after {
    height: 100%;
    background: #7c5bf1;
}

.server-item:hover h4 {
    color: var(--White);
}

@media (max-width: 1040px) {
    .servers {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        overflow: auto hidden;
        padding: 0 16px;
        scroll-padding: 16px;
        justify-content: flex-start;
        margin: -200px -16px 36px;
        scrollbar-width: none;
    }
}

</style>