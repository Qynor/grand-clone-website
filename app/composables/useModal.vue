<template>

    <div :id="props.class" class="modal" :class="[props.type, { 'modal--open': modal.open }]" :data-model="props.type">

        <div class="modal-close" @click="store.close(props.type)">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M16 18.2627L22.7882 25.0509L25.051 22.7882L18.2628 15.9999L25.0509 9.21179L22.7882 6.94904L16 13.7372L9.21178 6.94897L6.94904 9.21172L13.7373 15.9999L6.94897 22.7882L9.21171 25.051L16 18.2627Z"
                    fill="#7C5BF1"></path>
            </svg>
        </div>

        <div class="modal-wrapper" :class="props.type">
            <slot></slot>
        </div>

        <div :class="[`modal-background ${props.class}`]">
            <div v-if="props.class === 'primary'" v-html="modalsvg" class="primary-icon"></div>
        </div>

    </div>

</template>

<script setup lang="ts">

import modalsvg from '~/assets/icons/modalsvg.svg?raw'
import { watch, onMounted, onUnmounted } from 'vue'

const store = useModalStore()

const props = defineProps<{
    type: ModalDataTypes;
    class: ModalClassTypes
}>()

const modal = computed(() => store[props.type])

onMounted(() => {
    watch(() => modal.value.open, (open) => {
        document.body.style.overflow = open ? 'hidden' : ''
    }, { immediate: true })
})

onUnmounted(() => {
    document.body.style.overflow = ''
})

</script>

<style scoped lang="css">
.modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    opacity: 0;
    visibility: hidden;
    display: block;
    z-index: 9999;
    transition: .2s;
}

.modal.modal--open {
    opacity: 1;
    visibility: visible;
}

.modal-background,
.modal-wrapper {
    display: flex;
    height: 100%;
}

.modal-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    opacity: .98;
    justify-content: center;
}

.modal-background.primary {
    background: radial-gradient(80.56% 128.89% at 50% 0, #3f3681 0, #0d0b1b 100%);
}

.modal-background.secondary {
    background: rgba(0, 0, 0, .9);
}

.modal-wrapper {
    position: relative;
    align-items: center;
    padding-top: 200px;
    flex-direction: column;
    z-index: 1;
}

.primary-icon {
    position: absolute;
    opacity: 0;
    visibility: hidden;
    bottom: 0;
    transform: translateY(-50%);
    margin: 0 auto;
    transition: .4s ease-out;
}

.modal.modal--open .modal-background.primary .primary-icon {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

#primary.modal .modal-close {
    background: rgba(124, 91, 241, .2);
    border-radius: 12px;
    padding: 10px;
}

.modal-close {
    display: inline-flex;
    align-items: flex-start;
    gap: 10px;
    position: absolute;
    right: 18px;
    top: 18px;
    cursor: pointer;
    z-index: 2;
}

.modal-wrapper.install {
    overflow-y: auto;
    padding: 100px 16px;
    scrollbar-width: none;
}

</style>