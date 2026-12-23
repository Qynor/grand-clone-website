import { defineStore } from 'pinia'

import type { ModalDataTypes } from '@/types/modal.type'

export const useModalStore = defineStore('modal', {
    state: () => ({
        gallery: {
            open: false
        },
        register: {
            open: false
        },
        install: {
            open: false
        }
    }),
    actions: {
        open(name: ModalDataTypes) {
            this[name].open = true
        },
        close(name: ModalDataTypes) {
            this[name].open = false
        }
    }
})