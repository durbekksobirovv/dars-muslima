import { Button, Container, Flex, ScrollArea } from "@mantine/core";
import React from "react";

import useSWR from "swr";
import Link from "next/link";

const fetcher = (...args) => fetch(...args).then((res) => res.json());

const App_Nav = () => {
  const { data, error, isLoading } = useSWR(
    "https://lesson-bot-node.onrender.com/api/categories",
    fetcher
  );

  console.log(data);

  if (error) return <div>ошибка загрузки</div>;
  if (isLoading) return <div>загрузка...</div>;

  return (
    <>
      <Container size={"xl"} pt={"xs"}>
        <ScrollArea w={"100%"}>
          <Flex gap={"sm"} miw={750}>
            <Link href={`/`}>
              <Button variant="light">Home</Button>
            </Link>
            {data.map((item) => {
              return (
                <Link key={item._id} href={`/category/${item._id}`}>
                  <Button variant="light">{item.name}</Button>
                </Link>
              );
            })}
          </Flex>
        </ScrollArea>
      </Container>
    </>
  );
};

export default App_Nav;
