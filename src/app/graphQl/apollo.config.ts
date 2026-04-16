import { HttpLink } from 'apollo-angular/http'
import { HttpHeaders } from '@angular/common/http'
import { provideApollo } from 'apollo-angular'
import { inject } from '@angular/core'
import { InMemoryCache } from '@apollo/client'

export const apolloProvider = provideApollo(() => {
    const http = inject(HttpLink)
    const uri = "https://fwuzhgr7pfdohjaek62qyvmx6a.appsync-api.ap-south-1.amazonaws.com/graphql"
    const apiKey = "da2-twsjmk7jczbq3eic53ebqdes2i"

    return {
        link: http.create({
            uri,
            headers: new HttpHeaders().set('x-api-key',apiKey)
        }),
        cache: new InMemoryCache()
    }
})