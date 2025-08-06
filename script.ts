import { PrismaClient } from './generated/prisma'

const prisma = new PrismaClient()

async function main() {
    // =============================
    // ### Def of Done 1: Users
    // =============================
    console.log("\n\n### Def of Done 1: Users\n")


    // console.log("Insert users jon and jane")
    // await prisma.user.create({
    //     data: {
    //         username: 'jon',
    //         user_password: '123456',
    //         photo_url: 'jon_pic'
    //     }
    // })

    // await prisma.user.create({
    //     data: {
    //         username: 'jane',
    //         user_password: '123456',
    //         photo_url: 'jane_pic'
    //     }
    // })

    const jon = await prisma.user.findUnique({
        where: {
            username: 'jon'
        }
    })
    console.log("Select from user table user with username jon", jon)

    const jane = await prisma.user.findUnique({
        where: {
            username: 'jane'
        }
    })
    console.log("Select from user table user with username jane", jane)

    const users = await prisma.user.findMany()
    console.log("Show all users", users)

    // =============================
    // ### Def of Done 2: Posts
    // =============================
    console.log("\n\n### Def of Done 2: Posts\n")
    console.log("Insert post 'Test post' by jon")

    // await prisma.post.create({
    //     data: {
    //         author: {
    //             connect: {
    //                 id: jon!.id
    //             }
    //         },
    //         content: "Test post",
    //     }
    // })

    const testPost = await prisma.post.findFirst({
        where: {
            content: "Test post"
        }
    })
    console.log("Select post with 'Test post'", testPost)
    const jonPost = await prisma.post.findFirst({
        where: {
            userId: jon!.id
        }
    })

    console.log("Select post by user 'jon'", jonPost)

    const janePost = await prisma.post.findFirst({
        where: {
            userId: jane!.id
        }
    })
    console.log("Select post by user 'jane'", janePost)
    console.log("Insert post 'Jane post' by jane")

    // await prisma.post.create({
    //     data: {
    //         author: {
    //             connect: {
    //                 id: jane!.id
    //             }
    //         },
    //         content: "Jane post",
    //     }
    // })


    // =============================
    // ### Def of Done 3: Comments
    // =============================
    console.log("\n\n### Def of Done 3: Comments\n")

    // await prisma.comment.create({
    //     data: {
    //         content: "jane's comment 1",
    //         author: {
    //             connect: {
    //                 id: jane!.id
    //             }
    //         },
    //         post: {
    //             connect: {
    //                 id: testPost!.id
    //             }
    //         },
    //     }
    // })

    // await prisma.comment.create({
    //     data: {
    //         content: "jane's comment 2",
    //         author: {
    //             connect: {
    //                 id: jane!.id
    //             }
    //         },
    //         post: {
    //             connect: {
    //                 id: testPost!.id
    //             }
    //         },
    //     }
    // })


    // await prisma.comment.create({
    //     data: {
    //         content: "jon's comment",
    //         author: {
    //             connect: {
    //                 id: jon!.id
    //             }
    //         },
    //         post: {
    //             connect: {
    //                 id: testPost!.id
    //             }
    //         },
    //     }
    // })

    console.log("Jane adds comments to 'Test post'")
    console.log("Jon adds comment to 'Test post'")

    const testPostComments = await prisma.post.findFirst({
        where: {
            content: 'Test post'
        },
        include: {
            comments: true
        }
    })
    console.log("Select comments on 'Test post'", testPostComments)

    const janeComments = await prisma.comment.findMany({
        where: {
            userId: jane!.id
        }
    })
    console.log("Select comments from jane", janeComments)
    const jonComments = await prisma.comment.findMany({
        where: {
            userId: jon!.id
        }
    })
    console.log("Select comments from jon", jonComments)

    // =============================
    // ### Def of Done 4: Likes
    // =============================
    console.log("\n\n### Def of Done 4: Likes\n")

    console.log("Jane likes jon's 'Test post'")
    await prisma.like.create({
        data: {
            postId: testPost!.id,
            userId: jane!.id
        }
    })

    let likes = await prisma.post.findFirst({
        where: {
            content: 'Test post'
        },
        include: {
            likes: true
        }
    })
    console.log("Show likes for jon's 'Test post'", likes)
    console.log("Jane unlikes jon's 'Test post'")
    await prisma.like.deleteMany(
        {
            where: {
                postId: testPost!.id,
                userId: jane!.id
            }
        }
    )
    likes = await prisma.post.findFirst({
        where: {
            content: 'Test post'
        },
        include: {
            likes: true
        }
    })
    console.log("Show likes for jon's 'Test post'", likes)
    console.log("Jane likes 'Jane post'")

    await prisma.like.create({
        data: {
            postId: testPost!.id,
            userId: jane!.id
        }
    })

    // =============================
    // ### Def of Done 5: Followers
    // =============================
    console.log("\n\n### Def of Done 5: Followers\n")

    console.log("Jane follows jon")
    await prisma.follower.create({
        data: {
            followerId: jane!.id,
            followingId: jon!.id
        }
    })
    let janeFollowing = await prisma.user.findFirst({
        where: {
            username: 'jane'
        },
        include: {
            following: true
        }
    })
    console.log("Show who jane is following", janeFollowing)

    const jonFollowers = await prisma.user.findFirst({
        where: {
            username: 'jon'
        },
        include: {
            followers: true
        }
    })
    console.log("Show who is following jon", jonFollowers, { depth: null })
    console.log("Jane unfollows jon")
    await prisma.follower.deleteMany({
        where: {
            followerId: jane!.id
        }
    })

    janeFollowing = await prisma.user.findFirst({
        where: {
            username: 'jane'
        },
        include: {
            following: true
        }
    })
    console.log("Show who jane is following", janeFollowing)


    console.log("Jane follows jon")

    await prisma.follower.create({
        data: {
            followerId: jane!.id,
            followingId: jon!.id
        }
    })

    janeFollowing = await prisma.user.findFirst({
        where: {
            username: 'jane'
        },
        include: {
            following: true
        }
    })
    console.log("Show who jane is following", janeFollowing)


    // =============================
    // ### Final Boss Def of Done
    // =============================
    console.log("\n\n### Final Boss Def of Done\n")

    const testPostAllDetails = await prisma.post.findFirst({
        where: {
            content: 'Test post'
        },
        include: {
            author: true,
            comments: true,
            likes: true
        }
    })
    console.log("Show all details for 'Test post'", testPostAllDetails)

    const jonDetails = await prisma.user.findFirst({
        where: {
            username: 'jon'
        },
        include: {
            comments: true,
            followers: true,
            following: true,
            likes: true,
            posts: true
        }
    })

    console.log("Show details for jon", jonDetails)

    const janeFeed = await prisma.user.findFirst({
        where: {
            username: 'jane'
        },
        include: {
            comments: true,
            followers: true,
            following: true,
            likes: true,
            posts: true
        }
    })
    console.log("Show jane's feed", janeFeed)
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
