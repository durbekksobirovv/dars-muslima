"use client";

import React from "react";
import useSWR from "swr";
import Link from "next/link";
import {
    Button,
    Card,
    Container,
    Grid,
    Text,
} from "@mantine/core";

const fetcher = (...args) => fetch(...args).then(res => res.json());

const Page = () => {
    const { data, error, isLoading } = useSWR(
        "https://jsonplaceholder.typicode.com/posts",
        fetcher
    );

    if (error) return <div>Failed to load data</div>;
    if (isLoading) return <Container py="xl">Loading...</Container>;

    return (
        <Container py="xl">
            <Grid>
                {data.map((item) => (
                    <Grid.Col key={item.id} span={{ base: 12}}>
                        <Card shadow="sm" padding="lg" radius="md" withBorder>
                            <Text fw={500}>{item.title}</Text>
                            <Text size="sm" color="dimmed" mt="sm">
                                {item.body}
                            </Text>
                            <Link href={`/blog/${item.id}`} passHref>
                                <Button color="blue" fullWidth mt="md" radius="md">
                                    Book classic tour now
                                </Button>
                            </Link>
                        </Card>
                    </Grid.Col>
                ))}
            </Grid>
        </Container>
    );
};

export default Page;