import { Button, ButtonText } from "../ui/buttton";
import { Popover, PopoverBackdrop, PopoverArrow, PopoverBody, PopoverContent } from "@/components/ui/popover";
import { Text } from "@/components/ui/text";
import React from "react";



	
export default function Pop() {
     
        const [isOpen, setIsOpen] = React.useState(true);
        const handleOpen = () => {
          setIsOpen(true);
        };
        const handleClose = () => {
          setIsOpen(false);
        };
        return (
          <Popover
            isOpen={isOpen}
            onClose={handleClose}
            onOpen={handleOpen}
            placement="bottom" size="md" 
            trigger={(triggerProps) => {
              return (
                <Button
                  {...triggerProps}
                >
                  <ButtonText >
                    Open Popover
                  </ButtonText>
                </Button>
              );
            }}
          >
            <PopoverBackdrop/>
            <PopoverContent>
              <PopoverArrow />
              <PopoverBody>
                <Text  className="text-typography-900">
                  Alex, Annie and many others are already enjoying the Pro features,
                  don't miss out on the fun!
                </Text>
              </PopoverBody>
            </PopoverContent>
          </Popover>
        )
      }