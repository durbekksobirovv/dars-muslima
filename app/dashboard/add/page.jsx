"use client";

import {
  Button,
  Container,
  Grid,
  NumberInput,
  Paper,
  Select,
  Textarea,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import Link from "next/link";
import React from "react";
import useSWR from "swr";

const fetcher = (...args) => fetch(...args).then((res) => res.json());

const Page = () => {
  const {
    data: category,
    error,
    isLoading,
  } = useSWR("https://lesson-bot-node.onrender.com/api/categories", fetcher);

  const catSelect = category?.map((item) => ({
    value: item._id,
    label: item.name,
  }));

  const form = useForm({
    initialValues: {
      name: "",
      description: "",
      image: "",
      category: "",
      price: "",
      quantity: "",
    },
  });

  if (error) return <Container>failed to load</Container>;
  if (isLoading) return <Container>loading...</Container>;

  return (
    <Container size="xl" py="sm">
      <Link href="/dashboard">
        <Button variant="light">Orqaga Qaytish</Button>
      </Link>

      <form onSubmit={form.onSubmit((values) => console.log(values))}>
        <Paper p="md" mt="md" withBorder>
          <Grid>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <TextInput
                withAsterisk
                label="Maxsulot nomi"
                placeholder="Maxsulot nomi"
                key={form.key("name")}
                {...form.getInputProps("name")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <TextInput
                label="Rasm URL"
                placeholder="Rasm URL"
                {...form.getInputProps("image")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <Select
                label="Kategoriya"
                placeholder="Kategoriya tanlang"
                data={catSelect}
                {...form.getInputProps("category")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <NumberInput
                label="Narxi"
                placeholder="Narxini kiriting"
                {...form.getInputProps("price")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <NumberInput
                label="Miqdori"
                placeholder="Miqdorini kiriting"
                {...form.getInputProps("quantity")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12 }}>
              <Textarea
                resize="vertical"
                label="Tarif"
                placeholder="Qisqacha ma'lumot"
                {...form.getInputProps("description")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12 }}>
              <Button type="submit" mt="md">
                E'lonni qo‘shish
              </Button>
            </Grid.Col>
          </Grid>
        </Paper>
      </form>
    </Container>
  );
};

export default Page;
